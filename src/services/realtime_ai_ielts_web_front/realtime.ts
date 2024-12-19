// @ts-ignore
/* eslint-disable */
import { request } from 'umi';

/** 获取实时通话的Token和ChannelName POST /api/realtime/init */
export async function getRealTimeInitInfo(
  body: API.RealTimeReq,
  options?: { [key: string]: any },
) {
  return request<API.RealTimeInitRes>('/api/realtime/init', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
