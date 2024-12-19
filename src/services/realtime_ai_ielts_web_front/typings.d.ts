declare namespace API {
  type Agoratoken = string;

  type AppId = string;

  type ChannelName = string;

  type CommonResponse = {
    code: number;
    message: string;
    /** 公用的data字段 */
    data: Record<string, any>;
  };

  type RealTimeInitRes =
    // #/components/schemas/CommonResponse
    CommonResponse & {
      data?: {
        appId: AppId;
        channelName: ChannelName;
        token: Agoratoken;
        uid: Uid;
      };
    };

  type RealTimeReq = {
    voice?: voice;
  };

  type Uid = string;

  type voice = string;
}
