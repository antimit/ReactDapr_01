import {
    Dialog as MuiDialog,
    DialogContent,
    DialogTitle,
    IconButton,
    useMediaQuery,
    useTheme,
  } from "@mui/material";
  import CloseIcon from "@mui/icons-material/Close";


import {type ReactNode} from "react"

export interface WarningProps
{
    open: boolean;
    onClose : (value: string ) => void;
    title:string;
    content: ReactNode;
}

const WarningPanel = (props: WarningProps) =>
{
    const {onClose, open, title, content} = props;

    const theme = useTheme();

    const handleClose = () =>
    {
        onClose("");
    };

    return (
        <MuiDialog
        onClose={handleClose}
        open = {open}
        fullWidth
        maxWidth="sm"
        >
            <DialogTitle sx={{m: 0, p:2}}>{title}</DialogTitle>
            <IconButton
        id="close-dialog"
        aria-label="close"
        onClick={handleClose}
        sx={(theme) => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500],
        })}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent dividers>{content}</DialogContent>
        </MuiDialog>
    )
}


export default WarningPanel;
