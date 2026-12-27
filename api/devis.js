// Réception des demandes de devis du site 2M RÉNOVATION.
// Relaie la demande par e-mail à Horama Studio via FormSubmit (sans clé API).
const DESTINATION = 'tbanhng@gmail.com';

function clean(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = null;
    }
  }
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'invalid_body' });
  }

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 30);
  const city = clean(body.city, 120);
  const service = clean(body.service, 160);
  const clientType = body.clientType === 'professionnel' ? 'professionnel' : 'particulier';
  const message = clean(body.message, 2000);

  const cleanPhone = phone.replace(/[\s.-]/g, '');
  if (
    name.length < 2 ||
    !/^(\+33|0)[1-9]\d{8}$/.test(cleanPhone) ||
    !city ||
    !service
  ) {
    return res.status(400).json({ ok: false, error: 'invalid_fields' });
  }

  try {
    const upstream = await fetch(`https://formsubmit.co/ajax/${DESTINATION}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: 'Nouvelle demande de devis — 2M RÉNOVATION',
        _template: 'table',
        Nom: name,
        'Type de client': clientType,
        Téléphone: phone,
        'Commune du chantier': city,
        'Type de travaux': service,
        Message: message || '(aucun message)',
        Source: 'Formulaire de devis du site 2m-renovation.vercel.app',
      }),
    });

    const text = await upstream.text();
    let data = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
    const upstreamMessage =
      (data && typeof data.message === 'string' && data.message) || text || '';
    const success =
      upstream.ok && data && (data.success === true || data.success === 'true');

    if (success) {
      return res.status(200).json({ ok: true });
    }

    if (/activat/i.test(upstreamMessage)) {
      return res.status(503).json({
        ok: false,
        error: 'activation_required',
        detail: upstreamMessage.slice(0, 300),
      });
    }

    return res.status(502).json({
      ok: false,
      error: 'send_failed',
      detail: upstreamMessage.slice(0, 300),
    });
  } catch {
    return res.status(502).json({ ok: false, error: 'send_failed' });
  }
}
