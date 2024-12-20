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
      marginBottom: '300px',
      width: '190px',
      height: '190px',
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
    callStatus: {
      fontSize: 'var(--common-font-size-large)',
      color: 'var(--common-color-text-white)',
    },
    operationArea: {
      marginTop: 'var(--common-margin-7x)',
    },
    buttonGroup: {
      display: 'flex',
      justifyContent: 'space-between',
      width: '290px',
      height: '120px',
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
      cursor: 'pointer',
      svg: {
        fontSize: '42px',
        color: 'var(--common-color-white)',
      },
    },
    initiateButton: {
      background: 'var(--common-color-success)',
    },
    hangUpButton: {
      background: 'var(--common-color-error)',
      svg: {
        fontSize: '50px',
      },
    },
    micButton: {
      background: 'var(--common-color-bg-gray-2)',
      svg: {
        fontSize: '36px',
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
    spin: {
      i: {
        background: 'var(--common-color-bg-white) !important',
      },
    },
  };
});
