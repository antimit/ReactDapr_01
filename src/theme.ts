import {createTheme} from "@mui/material"
import type { ThemeOptions } from "@mui/material";

const themeOptions: ThemeOptions = {
    palette : {
        primary: {
            main: "#1A0359"
        },
        error : {
            main: "#D2514A",
        }
    },

    typography: {
        fontFamily: '"Baloo 2", "Poppins", "Quicksand", sans-serif',
        h1: {
          fontSize: "2rem",
          fontWeight: 700,
          color: "#4AA397",
        },
        h2: {
          fontSize: "1.75rem",
          fontWeight: 600,
          color: "#4AA397",
        },
        h3: {
          fontSize: "1.50rem",
          fontWeight: 600,
          color: "#4AA397",
        },
        body1: {
          fontSize: "1rem",
          color: "#333",
        },
      },

      
};



const theme = createTheme(themeOptions);

export default theme;