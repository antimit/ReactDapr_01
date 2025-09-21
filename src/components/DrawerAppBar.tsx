import {Box,AppBar,Container,Toolbar, Typography, ListItem, ListItemButton, Button} from "@mui/material"
import { Link } from "react-router-dom";




interface Props {

    appName : string,
    navItems: {title: string, url: string}[],
    handleOnClickLogout: () => void;
    handleOnClickNavigate: (href: string) => void;
};




const DrawerAppBar =(props : Props) =>
{

    
    const {navItems, handleOnClickNavigate, handleOnClickLogout} = props;

    const handleOnClickMenuItem = (href: string) =>
    {
        if(href === "/logout")
        {
            handleOnClickLogout();
        }
        else
        {
            handleOnClickNavigate(href);
        }
    }
    return (
    <Box>
        <AppBar component="nav">
            <Container maxWidth="lg">
                <Toolbar sx={{padding: "0 !important "}}>
                <Typography
              variant="h6"
              color="white"
              sx={{
                textDecoration: "none",
                flexGrow: 1,
                display: { xs: "none", sm: "block" },
              }}
              component={Link}
              to="/"
            >
              {props.appName}
            </Typography>
            
            <Box sx= {{display: {xs: "none", sm: "block"}}}>
                {navItems.map((item) =>(
                    <Button key={item.title}
                    sx = {{color: "white"}}
                    onClick = {()=> handleOnClickMenuItem(item.url)}>
                    {item.title}
                    </Button>
                ))}
            </Box>
            </Toolbar>
            </Container>

        </AppBar>
    </Box>
    )
};

export default DrawerAppBar;