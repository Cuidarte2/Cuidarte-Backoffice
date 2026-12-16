// theme.ts
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#053b5e", 
      light: "#e9e9e9",
      contrastText: "#fff",
    },
    secondary: {
      main: "#D1B984", // dorado
      contrastText: "#000",
    },
    background: {
      default: "#dbe9f3", // color de fondo claro
      paper: "white",
    },
    text: {
      primary: "#172B3A",
      secondary: "#405766",
    },
  },
  typography: {
    fontFamily: "Montserrat, Arial, sans-serif",
    fontSize: 16,
    button: {
      fontWeight: 700,
      textTransform: "none",
    },
    h4: {
      fontWeight: 700,
      color: "#172B3A",
    },
    h5: {
      fontWeight: 700,
      color: "#172B3A",
    },
    h6: {
      fontWeight: 700,
      color: "#172B3A",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontSize: "1rem",
          fontWeight: 500,
        },
      },
    },
    MuiListItemText: {
      styleOverrides: {
        primary: {
          color: "#172B3A",
          fontWeight: 700,
          fontSize: "1rem",
        },
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          color: "#053b5e",
          minWidth: 40,
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "#405766",
          fontWeight: 600,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#FFFFFF",
          color: "#172B3A",
          fontWeight: 500,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#405766",
            borderWidth: 2,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#053b5e",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#053b5e",
          },
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        root: {
          "&.Mui-focused:after": {
            borderBottom: "2px solid rgb(60, 134, 139)",
          },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        input: {
          "&:-webkit-autofill": {
            boxShadow: "0 0 0 1000px #b2cbdd inset",
            WebkitTextFillColor: "#2B2B2B",
            transition: "background-color 5000s ease-in-out 0s",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "16px",
          "& .MuiButton-root": {
            backgroundColor: "#B99342", 
            color: "white",
            padding: "8px 16px",
            marginTop: "8px",
            borderRadius: 20,
            textDecoration: "none", 
           
            "&:hover": {
              backgroundColor: "#8B5E3C",
            },
          },
        },
      },
    },
  },
});

export default theme;
