import React from 'react';
import { Modal, Form, Input, Select, Radio } from 'antd';
import type { Priority } from '../../types';
import { fetchDevices } from '../../api/devices';

interface CreateWorkOrderModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: { title: string; description: string; deviceId: string; priority: Priority }) => void;
  loading: boolean;
  defaultDeviceId?: string;
}

const CreateWorkOrderModal: React.FC<CreateWorkOrderModalProps> = ({
  open,
  onClose,
  onSubmit,
  loading,
  defaultDeviceId,
}) => {
  const [form] = Form.useForm();
  const [devices, setDevices] = React.useState<{ label: string; value: string }[]>([]);

  React.useEffect(() => {
    if (open) {
      fetchDevices().then((list) => {
        setDevices(list.map((d) => ({ label: `${d.name} (${d.buildingId})`, value: d.id })));
      });
      if (defaultDeviceId) {
        form.setFieldsValue({ deviceId: defaultDeviceId });
      }
    }
  }, [open, defaultDeviceId, form]);

  const handleOk = async () => {
    const values = await form.validateFields();
    onSubmit(values);
    form.resetFields();
  };

  return (
    <Modal
      title="创建工单"
      open={open}
      onOk={handleOk}
      onCancel={() => {
        form.resetFields();
        onClose();
      }}
      confirmLoading={loading}
      okText="提交"
      cancelText="取消"
    >
      <Form form={form} layout="vertical" initialValues={{ priority: 'medium' }}>
        <Form.Item
          label="标题"
          name="title"
          rules={[
            { required: true, message: '请输入工单标题' },
            { max: 100, message: '标题最多 100 字符' },
          ]}
        >
          <Input placeholder="请输入工单标题" />
        </Form.Item>
        <Form.Item
          label="描述"
          name="description"
          rules={[{ max: 500, message: '描述最多 500 字符' }]}
        >
          <Input.TextArea rows={3} placeholder="请输入问题描述" />
        </Form.Item>
        <Form.Item
          label="关联设备"
          name="deviceId"
          rules={[{ required: true, message: '请选择关联设备' }]}
        >
          <Select
            showSearch
            placeholder="请选择设备"
            options={devices}
            filterOption={(input, option) =>
              (option?.label as string)?.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Form.Item>
        <Form.Item label="优先级" name="priority">
          <Radio.Group>
            <Radio value="high">高</Radio>
            <Radio value="medium">中</Radio>
            <Radio value="low">低</Radio>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CreateWorkOrderModal;
