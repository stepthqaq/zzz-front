/** 统一响应格式 */
export const ok = (res, data, message = 'success') =>
  res.json({ code: 0, message, data });

export const fail = (res, message, code = 400) =>
  res.status(code).json({ code, message });
