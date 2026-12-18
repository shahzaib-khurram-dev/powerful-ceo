import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from './App.tsx'
import Home from './pages/Home.tsx';

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#0D4036",
      dark: "#013330",
      light: "#E0F2F1",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#DFF3F0",
      light: "#E0F2F1",
      dark: "#0D4036",
      contrastText: "#121625",
    },

    text: {
      primary: "#121625",
      secondary: "#515770",
      disabled: "#9296A5",
    },

    background: {
      default: "#FFFFFF",
      paper: "#F8F8FB",
    },

    divider: "#DDDEE8",

    success: {
      main: "#72BFAE",
      light: "#E0F2F0",
      dark: "#0D4036",
    },
  },

  shape: {
    borderRadius: 8,
  },

  typography: {
    fontFamily: '"Inter", sans-serif',

    h1: {
      fontFamily: '"Lora", serif',
      fontWeight: 500,
      fontSize: "60px",
      lineHeight: "72px",
      letterSpacing: "-1.5px",
    },

    h2: {
      fontFamily: '"Lora", serif',
      fontWeight: 500,
      fontSize: "40px",
      lineHeight: "48px",
      letterSpacing: "-0.8px",
    },

    h3: {
      fontFamily: '"Lora", serif',
      fontWeight: 500,
      fontSize: "32px",
      lineHeight: "40px",
    },

    h4: {
      fontFamily: '"Lora", serif',
      fontWeight: 500,
      fontSize: "28px",
      lineHeight: "36px",
    },

    h5: {
      fontFamily: '"Lora", serif',
      fontWeight: 500,
      fontSize: "24px",
      lineHeight: "32px",
    },

    h6: {
      fontFamily: '"Lora", serif',
      fontWeight: 600,
      fontSize: "20px",
      lineHeight: "28px",
    },

    subtitle1: {
      fontWeight: 400,
      fontSize: "18px",
      lineHeight: "28px",
    },

    subtitle2: {
      fontWeight: 400,
      fontSize: "16px",
      lineHeight: "24px",
    },

    body1: {
      fontWeight: 400,
      fontSize: "16px",
      lineHeight: "26px",
    },

    body2: {
      fontWeight: 400,
      fontSize: "14px",
      lineHeight: "22px",
    },

    button: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 500,
      fontSize: "16px",
      lineHeight: 1.5,
      textTransform: "none",
    },

    caption: {
      fontWeight: 500,
      fontSize: "12px",
      lineHeight: "18px",
    },

    overline: {
      fontWeight: 600,
      fontSize: "11px",
      lineHeight: "16px",
      letterSpacing: "1px",
    },
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: "smooth",
        },

        body: {
          margin: 0,
          backgroundColor: "#FFFFFF",
          color: "#121625",
          fontFamily: '"Inter", sans-serif',
        },

        "*": {
          boxSizing: "border-box",
        },

        a: {
          color: "inherit",
          textDecoration: "none",
        },
      },
    },

    MuiContainer: {
      styleOverrides: {
        root: {
          width: "100%",
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          justifyContent: "space-between",
          boxShadow: "none",
          backgroundColor: "#FFFFFF",
          color: "#121625",
          paddingInline: "140px",
          paddingBlock: "24px"
        },
      },
    },

    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },

      styleOverrides: {
        root: {
          padding: 0,
          borderRadius: "8px"
        },

        text: {
          color: "#121625"
        },

        contained: {
          color: "#FFFFFF",
          backgroundColor: "#02665F",
          fontSize: "16px",
          lineHeight: 1.5,
          fontWeight: 500,
          textAlign: "center",
          paddingBlock: "12px",
          paddingInline: "16px",

          "&:hover": {
            backgroundColor: "#0B4136",
            boxShadow: "none",
          },
        },

        outlined: {
          color: "#02665F",
          borderColor: "#02665F",
          paddingBlock: "11px",
          paddingInline: "16px",

          "&:hover": {
            backgroundColor: "#E0F2F0",
            borderColor: "#0D4036",
          },
        },

        sizeSmall: {
          fontSize: "14px",
          paddingBlock: "8px",
          paddingInline: "12px",
        },

        sizeLarge: {
          fontSize: "16px",
          paddingBlock: "14px",
          paddingInline: "24px",
        },
      },
    },

    MuiMenu: {
      styleOverrides: {
        paper: {
          width: "320px",
          paddingBlock: 0,
          border: "1px solid #DDDEE8",
          borderRadius: "16px",
          boxShadow: "0px 8px 16px 0px #1E1E1E33",
        },

        list: {
          padding: 0,
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },

        rounded: {
          borderRadius: "8px",
        },
      },
    },

    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: "#DDDEE8",
        },
      },
    },
  },
});

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <Home />
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
)