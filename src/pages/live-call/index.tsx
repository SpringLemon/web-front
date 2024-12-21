import { getRealTimeInitInfo } from '@/services/realtime_ai_ielts_web_front/realtime';
import {
  AudioMutedOutlined,
  AudioOutlined,
  PhoneFilled,
} from '@ant-design/icons';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import AgoraRTC, {
  AgoraRTCProvider,
  RemoteUser,
  useJoin,
  useLocalMicrophoneTrack,
  usePublish,
  useRemoteUsers,
} from 'agora-rtc-react';
import { Spin, message } from 'antd';
import { useEffect, useState } from 'react';
import { FormattedMessage, useIntl } from 'umi';
import { useStyles } from './style';

function LiveCallApp() {
  const intl = useIntl();
  const { styles } = useStyles();

  const [calling, setCalling] = useState<boolean>(false);
  const [appid, setAppid] = useState<string>('');
  const [channel, setChannel] = useState<string>('');
  const [token, setToken] = useState<string>('');
  const [uid, setUid] = useState<number>(2);
  const [micStatus, setMicStatus] = useState<boolean>(true);
  const [messageApi, contextHolder] = message.useMessage();

  // 进入channel
  const { isLoading, isConnected, error } = useJoin(
    { appid, channel, token, uid },
    calling,
  );

  // 本地用户
  const { localMicrophoneTrack } = useLocalMicrophoneTrack(micStatus);
  usePublish([localMicrophoneTrack]);

  // 远程用户
  const remoteUsers = useRemoteUsers();

  const bubbleBg = isConnected
    ? '--common-color-success'
    : '--common-color-error';

  const startCall = async () => {
    const res = await getRealTimeInitInfo({
      voice: 'alloy',
    });
    if (res.code === 200) {
      const data = res.data;
      setAppid(data.appId);
      setChannel(data.channelName);
      setToken(data.token);
      setUid(data.uid);
      // 开始通话
      setCalling(true);
    }
  };

  const closeCall = () => {
    setCalling(false);
  };

  useEffect(() => {
    // 连接失败
    if (error) {
      setCalling(false);
      messageApi.error(
        intl.formatMessage({ id: 'live_call_connect_error_tips' }),
      );
    }
  }, [error]);

  return (
    <>
      <div className={styles.container}>
        <div className={`${styles.container} ${styles.bg}`}></div>
        <div className={`${styles.container} ${styles.filter}`}></div>
        <div className={styles.content}>
          <main className={styles.main}>
            <div className={styles.avatarContainer}>
              <img
                className={styles.avatar}
                src="https://pic-zeyull.oss-cn-chengdu.aliyuncs.com/img/51587511_p0.png"
              />
              <p>
                {intl.formatMessage({
                  id: 'live_call_avatar_title',
                })}
              </p>
              <div className={styles.bubble}>
                <div
                  className={styles.rect1}
                  style={{ background: `var(${bubbleBg})` }}
                ></div>
                <div
                  className={styles.rect2}
                  style={{ background: `var(${bubbleBg})` }}
                ></div>
                <div
                  className={styles.rect3}
                  style={{ background: `var(${bubbleBg})` }}
                ></div>
              </div>
            </div>
            {isConnected && (
              <p className={styles.callStatus}>
                {intl.formatMessage({
                  id: 'live_call_call_status_in_call_label',
                })}
              </p>
            )}
            {isLoading && <Spin className={styles.spin} size="large" />}
            {!isLoading && (
              <div className={styles.operationArea}>
                {!isConnected ? (
                  <div className={styles.buttonBox}>
                    <div
                      className={`${styles.button} ${styles.initiateButton}`}
                      onClick={() => {
                        startCall();
                      }}
                    >
                      <PhoneFilled />
                      <span className={`${styles.ripple1} ${styles.ripple}`} />
                      <span className={`${styles.ripple2} ${styles.ripple}`} />
                      <span className={`${styles.ripple3} ${styles.ripple}`} />
                    </div>
                    <p>
                      {intl.formatMessage({
                        id: 'live_call_initiate_call_label',
                      })}
                    </p>
                  </div>
                ) : (
                  <div className={styles.buttonGroup}>
                    <div className={styles.buttonBox}>
                      <div
                        className={`${styles.button} ${styles.micButton}`}
                        onClick={() => setMicStatus(!micStatus)}
                      >
                        {micStatus ? <AudioOutlined /> : <AudioMutedOutlined />}
                      </div>
                      <p>
                        <FormattedMessage
                          id={
                            micStatus
                              ? 'live_call_close_mic_label'
                              : 'live_call_open_mic_label'
                          }
                        />
                      </p>
                    </div>
                    <div className={styles.buttonBox}>
                      <div
                        className={`${styles.button} ${styles.hangUpButton}`}
                        onClick={() => closeCall()}
                      >
                        <FontAwesomeIcon icon={faXmark} />
                      </div>
                      <p>
                        {intl.formatMessage({
                          id: 'live_call_hang_up_label',
                        })}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
      <div id="channel-user">
        {remoteUsers.map((user) => (
          <div className="user" key={user.uid}>
            <RemoteUser user={user}></RemoteUser>
          </div>
        ))}
      </div>
      {contextHolder}
    </>
  );
}

export default function LiveCallPage() {
  // 搭建客户端
  const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });

  // 解码服务端发送的数据块(如果数据块太大会拆分发送，所以如果遇到拆分后续需要重新组装起来)
  function decodeAndHandleDataChunk(dataChunk: Uint8Array) {
    const decoder = new TextDecoder('utf-8');
    const dataString = decoder.decode(dataChunk);

    console.log(dataString);
    // 例如
    // item_AgxVtX2UPmaEPbuV86J02|1|1|eyJldmVudF9pZCI6ICJldmVudF9BZ3hWdU9pWmF0VkVrdGk5Z0xRR2kiLCAicmVzcG9uc2VfaWQiOiAicmVzcF9BZ3hWdEg4VFJCd2NMTzNtSG84NkIiLCAiaXRlbV9pZCI6ICJpdGVtX0FneFZ0WDJVUG1hRVBidVY4NkowMiIsICJvdXRwdXRfaW5kZXgiOiAwLCAiY29udGVudF9pbmRleCI6IDAsICJkZWx0YSI6ICIgdG8iLCAidHlwZSI6ICJyZXNwb25zZS5hdWRpb190cmFuc2NyaXB0LmRlbHRhIn0=
    // 分别是 msgId|当前数据块所处序号|数据块总序号|数据
    // 拆分输入字符串，获取Base64编码部分
    // todo 多个数据块如何解析组装（需要一个全局的缓冲数组，拿到数据块的时候先判断，如果该数据块还未接收完，则放入缓冲数组）
    const parts = dataString.split('|');

    if (parts.length !== 4) {
      throw new Error('Invalid input format');
    }

    // const messageId = parts[0];
    // const currentNum = parts[1];
    // const totalNum = parts[2];
    // 获取 Base64 部分
    const base64Encoded = parts[3];

    // 使用 atob() 解码 Base64 字符串
    const binaryString = atob(base64Encoded);

    // 将二进制字符串转换为 Uint8Array
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // 打印解析后的数据
    console.log(decoder.decode(bytes));
  }

  // 监听事件 服务端发送的文字信息（流式字幕，控制命令等）
  client.on('stream-message', (uid, payload) => {
    console.info(`received data stream message from ${uid}: `, payload);
    decodeAndHandleDataChunk(payload);
  });

  return (
    <AgoraRTCProvider client={client}>
      <LiveCallApp />
    </AgoraRTCProvider>
  );
}
