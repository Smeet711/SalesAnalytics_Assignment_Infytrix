export const ok = (res, data = {}, message = 'success') => {
  return res.status(200).json({ status: 'ok', message, data });
};

export const error = (res, message = 'error', status = 500) => {
  return res.status(status).json({ status: 'error', message });
};
