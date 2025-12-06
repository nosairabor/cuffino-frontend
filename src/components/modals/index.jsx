// @ts-ignore

import { classes } from "../utils";
import { Modal } from "antd";

// interface RodalProps {
//   children: React.ReactNode;
//   isVisible: boolean;
//   customStyles?: React.CSSProperties;
//   className?: string;
//   onClose: () => void;
// }
const CustomModal = ({
  children,
  isVisible,
  customStyles,
  className = "",
  onClose,
  classProp = "",
}) => {
  return (
    <Modal
      open={isVisible}
      closable={true}
      footer={null}
      onCancel={onClose} // <-- must be onCancel
      modalRender={
        typeof customStyles === "function"
          ? customStyles
          : (modal) => (
              <div
                className={classes("", className)}
                style={customStyles}
              >
                {modal}
              </div>
            )
      }
      
      className={`!w-full max-w-[300px] md:!max-w-[800px] scrollable-container overflow-y-scroll !h-full !max-h-[90vh] ${classProp}`}
    >
      <div className="mt-5 w-full">{children}</div>
    </Modal>
  );
};

export default CustomModal;
