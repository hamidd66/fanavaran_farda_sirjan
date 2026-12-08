import { Button, Ratio } from "react-bootstrap"
import { FaRegCircleUser, FaRegTrashCan, FaUpload } from "react-icons/fa6"

import "./imagePicker.css"

function ImagePicker({ image, changeHandler, name, isMultiple = false }) {

    const imageHandler = event => {
        const selectedFiles = Array.from(event.target.files || []);

        if (isMultiple) {
            const items = selectedFiles.map((file, index) => ({
                file_index: index,
                purpose: 'cover',
                display_order: index + 1,
                is_primary: index === 0,
                is_active: true
            }));

            changeHandler("items", items);
            changeHandler(event);
        } else {
            changeHandler(event);
        }
    };
    return (
        <div className="admin-avatar-upload-section mt-2 mb-4">
            <div className="admin-avatar-preview-box">
                <Ratio aspectRatio="1x1" className="admin-avatar-preview-box">
                    {image instanceof File ? (
                        <img src={URL.createObjectURL(image)} alt="Preview" className="admin-avatar-preview-img image-fit" />
                    ) : (
                        <FaRegCircleUser fontSize="28px" color="#94a3b8" />
                    )}
                </Ratio>
            </div>
            <div className="admin-avatar-upload-actions">
                <label className="admin-btn-secondary admin-avatar-upload-btn">
                    <FaUpload fontSize="15px" />
                    انتخاب تصویر
                    <input type="file" multiple={isMultiple} accept="image/*" name={name} onChange={imageHandler} style={{ display: 'none' }} />
                </label>
                <span className="admin-avatar-hint">فرمت‌های JPG، PNG (حداکثر ۲ مگابایت)</span>
            </div>
            {!!image && (
                <Button variant="danger" className="btn-sm align-self-start" type="button" onClick={() => changeHandler(name, null)}>
                    <FaRegTrashCan />
                </Button>
            )}
        </div>
    )
}

export default ImagePicker