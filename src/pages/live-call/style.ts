import { createStyles } from 'antd-style';

export const useStyles = createStyles(() => {
  return {
    container: {
      width: '100%',
      height: '100vh',
    },
    bg: {
      position: 'absolute',
      backgroundImage:
        'url(https://pic-zeyull.oss-cn-chengdu.aliyuncs.com/img/51587511_p0.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      filter: 'blur(20px)',
    },
    filter: {
      position: 'absolute',
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    content: {
      position: 'relative',
      padding: 'var(--common-padding-3x)',
      zIndex: 1,
    },
    main: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: '120px',
      alignItems: 'center',
    },
    avatarContainer: {
      position: 'relative',
      width: '190px',
      textAlign: 'center',
      p: {
        marginTop: 'var(--common-margin-5x)',
        color: 'var(--common-color-text-white)',
        fontSize: 'var(--common-font-size-title)',
      },
    },
    avatar: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      boxSizing: 'border-box',
      borderRadius: '40px',
      border: '4px solid',
      borderColor: 'var(--common-color-divider-line)',
    },
    bubble: {
      position: 'absolute',
      top: '-22px',
      right: '-35px',
      width: '85px',
      height: '55px',
      backgroundColor: 'var(--common-color-bg-white)',
      borderRadius: '40px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '10px',
      '@keyframes heightAnimation': {
        '0%, 100%': { height: '24px' },
        '50%': { height: '36px' },
      },
      div: {
        width: '10px',
        borderRadius: '12px',
        backgroundColor: 'black',
        height: '36px',
        animation: 'heightAnimation 1s infinite ease-in-out',
      },
    },
    rect1: {
      animationDelay: '0s !important',
    },
    rect2: {
      animationDelay: '0.6s !important',
    },
    rect3: {
      animationDelay: '1.2s !important',
    },
    buttonGroup: {
      marginTop: '290px',
    },
    buttonBox: {
      textAlign: 'center',
      p: {
        marginTop: 'var(--common-margin-5x)',
        color: 'var(--common-color-text-white)',
        fontSize: 'var(--common-font-size-large)',
      },
    },
    button: {
      position: 'relative',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '90px',
      height: '90px',
      borderRadius: '50%',
      background: 'var(--common-color-success)',
      cursor: 'pointer',
      svg: {
        fontSize: '42px',
        color: 'var(--common-color-white)',
      },
    },
    ripple: {
      '@keyframes rippleAnimation': {
        '0%': {
          transform: 'scale(0)',
          opacity: 1,
        },
        '100%': {
          transform: 'scale(1.7)',
          opacity: 0,
        },
      },
      position: 'absolute',
      zIndex: '-1',
      borderRadius: '50%',
      background: 'var(--common-color-success)',
      width: '100%',
      height: '100%',
      transform: 'scale(0)',
      animation: 'rippleAnimation 3s infinite cubic-bezier(.3,.9,.6,1)',
    },
    ripple1: {
      animationDelay: '0.6s !important',
    },
    ripple2: {
      animationDelay: '1.2s !important',
    },
    ripple3: {
      animationDelay: '1.8s !important',
    },
  };
});
