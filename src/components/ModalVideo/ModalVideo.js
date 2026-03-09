import React, { useState, useEffect } from "react";
import { Modal } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import ReactPlayer from "react-player";

import "./ModalVideo.scss";

export default function ModalVideo(props) {
  const { videoKey, videoPlatform, isOpen, close } = props;
  const [urlVideo, setUrlVideo] = useState(null);

  useEffect(() => {
    switch (videoPlatform) {
      case "YouTube":
        setUrlVideo(`https://youtu.be/${videoKey}`);
        break;
      case "Vimeo":
        setUrlVideo(`https://vimeo.com/${videoKey}`);
        break;
      default:
        setUrlVideo(null);
        break;
    }
  }, [videoKey, videoPlatform]);

  return (
    <Modal
      className="modal-video"
      open={isOpen}
      centered
      width="92vw"
      style={{ top: 24 }}
      styles={{
        root: {
          maxWidth: 1400,
          paddingBottom: 24,
        },
        container: {
          overflow: "hidden",
          backgroundColor: "#000",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: 18,
          boxShadow: "0 24px 80px rgba(0, 0, 0, 0.45)",
          padding: 0,
        },
        body: {
          backgroundColor: "#000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        },
      }}
      closeIcon={<CloseOutlined style={{ color: "#fff", fontSize: 28 }} />}
      onCancel={close}
      footer={false}
      destroyOnHidden
    >
      <ReactPlayer
        src={urlVideo}
        playing={isOpen}
        controls
        playsInline
        width="100%"
        height="100%"
        style={{ aspectRatio: "16 / 9" }}
        config={{
          youtube: {
            playerVars: {
              autoplay: 1,
              modestbranding: 1,
              rel: 0,
            },
          },
          vimeo: {
            autoplay: true,
          },
        }}
      />
    </Modal>
  );
}
