"use client";

import { Button, Modal, Table } from "antd";
import axios from "axios";
import React, { useEffect, useState } from "react";

const App = () => {
  class ToDoList {
    apiUrl = "https://68500eabe7c42cfd179731c9.mockapi.io/users/users";

    async GetData() {
      try {
        const res = await axios.get(this.apiUrl);
        return res.data;
      } catch (error) {
        console.error(error);
        return [];
      }
    }

    async EditData(obj) {
      try {
        const res = await axios.put(`${this.apiUrl}/${obj.id}`, obj);
        return res.data;
      } catch (error) {
        console.error(error);
      }
    }

    async AddData(obj) {
      try {
        const res = await axios.post(this.apiUrl, obj);
        return res.data;
      } catch (error) {
        console.error(error);
      }
    }

    async DeleteData(id) {
      try {
        const res = await axios.delete(`${this.apiUrl}/${id}`);
        return res.data;
      } catch (error) {
        console.error(error);
      }
    }
  }

  const todo = new ToDoList();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const res = await todo.GetData();
    setData(res || []);
    setLoading(false);
  };

  const editData = async (obj) => {
    setLoading(true);
    await todo.EditData(obj);
    setLoading(false);
    loadData();
  };

  const addData = async (obj) => {
    setLoading(true);
    await todo.AddData(obj);
    setLoading(false);
    loadData();
  };

  const deleteData = async (id) => {
    setLoading(true);
    await todo.DeleteData(id);
    setLoading(false);
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  const [isOpenModal, setIsOpenModal] = useState(false);
  const [modalType, setModalType] = useState("add"); // "add" or "edit"
  const [currentRecord, setCurrentRecord] = useState(null);

  const showModal = (type, record = null) => {
    setModalType(type);
    setCurrentRecord(record);
    setIsOpenModal(true);
  };

  const closeModal = () => {
    setIsOpenModal(false);
    setCurrentRecord(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newObj = {
      name: e.target.name.value.trim(),
      des: e.target.des.value.trim(),
      status: currentRecord ? currentRecord.status : false,
    };

    if (modalType === "add") {
      addData(newObj);
    } else if (modalType === "edit" && currentRecord) {
      editData({ ...currentRecord, ...newObj });
    }
    closeModal();
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (text) => <span className="font-semibold">{text}</span>,
    },
    {
      title: "Description",
      dataIndex: "des",
      key: "des",
      ellipsis: true,
    },
    {
      title: "Status",
      key: "status",
      render: (_, record) => (
        <span
          onClick={() => editData({ ...record, status: !record.status })}
          className={`cursor-pointer px-3 py-1 rounded-full text-white text-sm transition-colors duration-300 ${
            record.status ? "bg-green-600 hover:bg-green-700" : "bg-yellow-500 hover:bg-yellow-600"
          }`}
        >
          {record.status ? "Done" : "Pending"}
        </span>
      ),
      filters: [
        { text: "Done", value: true },
        { text: "Pending", value: false },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <div className="flex gap-3">
          <Button
            type="default"
            className="transition-colors duration-200 hover:bg-blue-100"
            onClick={() => showModal("edit", record)}
          >
            Edit
          </Button>
          <Button danger onClick={() => deleteData(record.id)}>
            Delete
          </Button>
          {/* Если есть компонент Drawer, раскомментируй ниже */}
          {/* <Drawer el={record} /> */}
        </div>
      ),
    },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto bg-white rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">ToDo List</h1>
        <Button type="primary" size="large" onClick={() => showModal("add")}>
          Add Task
        </Button>
      </div>

      <Table
        dataSource={data}
        columns={columns}
        rowKey="id"
        loading={loading}
        bordered
        pagination={{ pageSize: 7 }}
      />

      <Modal
        open={isOpenModal}
        title={modalType === "add" ? "Add Task" : "Edit Task"}
        onCancel={closeModal}
        footer={null}
        destroyOnClose
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            name="name"
            defaultValue={currentRecord?.name || ""}
            placeholder="Name"
            required
            className="border border-gray-300 rounded-md px-4 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="des"
            defaultValue={currentRecord?.des || ""}
            placeholder="Description"
            required
            className="border border-gray-300 rounded-md px-4 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <div className="flex justify-end gap-3">
            <Button type="primary" htmlType="submit" size="middle">
              Save
            </Button>
            <Button onClick={closeModal} htmlType="button" size="middle">
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default App;
