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
  const [uid, setUid] = useState<number>();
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

  return (
    <AgoraRTCProvider client={client}>
      <LiveCallApp />
    </AgoraRTCProvider>
  );
}
