// @ts-ignore
/* eslint-disable */
import { request } from 'umi';

/** 获取实时通话的Token和ChannelName POST /api/realtime/init */
export async function getRealTimeInitInfo(options?: { [key: string]: any }) {
  return request<API.RealTimeInitRes>('/api/realtime/init', {
    method: 'POST',
    ...(options || {}),
  });
}
