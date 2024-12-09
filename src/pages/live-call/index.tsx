import {
  AudioMutedOutlined,
  AudioOutlined,
  PhoneFilled,
} from '@ant-design/icons';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import { FormattedMessage, useIntl } from 'umi';
import { useStyles } from './style';

enum ChannelType {
  DISCONNECT = 'disconnect',
  CONNECT = 'connect',
}

enum MicrophoneStatus {
  USE = 'use',
  DISABLE = 'disable',
}

enum CallStatus {
  INCALL = 'InCall',
  ENDED = 'Ended',
}

const statusTextMap = {
  [CallStatus.INCALL]: 'live_call_call_status_in_call_label',
  [CallStatus.ENDED]: 'live_call_call_status_ended_label',
};

export default function LiveCallPage() {
  const [channelType, setChannelType] = useState<ChannelType>(
    ChannelType.DISCONNECT,
  );
  const [micStatus, setMicStatus] = useState<MicrophoneStatus>(
    MicrophoneStatus.USE,
  );
  const [callStatus] = useState<CallStatus>(CallStatus.INCALL);
  const intl = useIntl();
  const { styles } = useStyles();

  const bubbleBg =
    channelType === ChannelType.CONNECT
      ? '--common-color-success'
      : '--common-color-error';

  return (
    <div className={styles.container}>
      <div className={`${styles.container} ${styles.bg}`}></div>
      <div className={`${styles.container} ${styles.filter}`}></div>
      <div className={styles.content}>
        <header></header>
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
          {channelType === ChannelType.CONNECT && (
            <p className={styles.callStatus}>
              {intl.formatMessage({ id: statusTextMap[callStatus] })}
            </p>
          )}
          <div className={styles.operationArea}>
            {channelType === ChannelType.DISCONNECT ? (
              <div className={styles.buttonBox}>
                <div
                  className={`${styles.button} ${styles.initiateButton}`}
                  onClick={() => {
                    setChannelType(ChannelType.CONNECT);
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
                    onClick={() => {
                      setMicStatus(
                        micStatus === MicrophoneStatus.USE
                          ? MicrophoneStatus.DISABLE
                          : MicrophoneStatus.USE,
                      );
                    }}
                  >
                    {micStatus === MicrophoneStatus.USE ? (
                      <AudioOutlined />
                    ) : (
                      <AudioMutedOutlined />
                    )}
                  </div>
                  <p>
                    <FormattedMessage
                      id={
                        micStatus === MicrophoneStatus.USE
                          ? 'live_call_close_mic_label'
                          : 'live_call_open_mic_label'
                      }
                    />
                  </p>
                </div>
                <div className={styles.buttonBox}>
                  <div
                    className={`${styles.button} ${styles.hangUpButton}`}
                    onClick={() => {
                      setChannelType(ChannelType.DISCONNECT);
                    }}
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
        </main>
      </div>
    </div>
  );
}
