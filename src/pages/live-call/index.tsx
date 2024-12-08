import { PhoneFilled } from '@ant-design/icons';
import { useState } from 'react';
import { useIntl } from 'umi';
import { useStyles } from './style';

enum BubbleType {
  disConnect = '--common-color-error',
  connect = '--common-color-success',
}

export default function LiveCallPage() {
  const [bubbleType, setBubbleType] = useState(BubbleType.disConnect);
  const intl = useIntl();
  const { styles } = useStyles();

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
                style={{ background: `var(${bubbleType})` }}
              ></div>
              <div
                className={styles.rect2}
                style={{ background: `var(${bubbleType})` }}
              ></div>
              <div
                className={styles.rect3}
                style={{ background: `var(${bubbleType})` }}
              ></div>
            </div>
          </div>
          <div className={styles.buttonGroup}>
            <div className={styles.buttonBox}>
              <div
                className={styles.button}
                onClick={() => {
                  setBubbleType(BubbleType.connect);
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
          </div>
        </main>
      </div>
    </div>
  );
}
