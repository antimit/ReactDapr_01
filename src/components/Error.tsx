import { type BoxProps } from "@mui/material";
import {Box, Button, Typography} from "@mui/material"
import { Trans } from "@lingui/macro";

export function Error ({
    title,
    message,
    onRetry,
    onGoBack,
    hideBackButton,
    sideBorders = true
} :{
    title?: string,
    message?: string, 
    onRetry?: ()=> unknown,
    onGoBack?: ()=> unknown,
    hideBackButton?: boolean,
    sideBorders?: boolean
})
{
    return (
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent:  "space-between",
            gap: 5, // roughly a.gap_5xl
            pt: 175,
            pb: 110,
            borderLeft: sideBorders ? 1 : 0,
            borderRight: sideBorders ? 1 : 0,
            borderColor: "divider",
          }}
        >
          {/* Header + message */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2, // roughly a.gap_lg
            }}
          >
            <Typography variant="h4" fontWeight={700}>
              {title}
            </Typography>
      
            <Typography
              variant="body1"
              align="center"
              sx={{
                lineHeight: 1.4,
                color: "text.primary",
                width: "100%",
                px:  2, // a.px_lg on mobile
              }}
            >
              {message}
            </Typography>
          </Box>
      
          {/* Actions */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1.5, // roughly a.gap_md
              width:  "100%",
              px:  2,
            }}
          >
            {onRetry && (
              <Button
                variant="contained"
                color="primary"
                onClick={onRetry}
                size="large"
                sx={{ borderRadius: 1, overflow: "hidden", py: 1.25 }}
              >
                <Trans>Retry</Trans>
              </Button>
            )}
      
            {/* {!hideBackButton && (
              <Button
                variant="contained"
                color={onRetry ? "secondary" : "primary"}
                onClick={goBack}
                size="large"
                sx={{ borderRadius: 1, overflow: "hidden", py: 1.25 }}
              >
                <Trans>Go Back</Trans>
              </Button>
            )} */}
          </Box>
        </Box>
      );
}