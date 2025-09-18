import React from "react";
import { useSelector } from "react-redux";

export default function Practise() {
  const profile = useSelector((state) => state.profile);
  return (
    <div>
      <h3>Thông tin cá nhân</h3>
      <div>id: {profile[0].id}</div>
      <div>Họ và tên: {profile[0].name}</div>
      <div>Giới tính: {profile[0].sex}</div>
      <div>Ngày sinh: {profile[0].dateOfBirth}</div>
      <div>Địa chỉ: {profile[0].address}</div>
    </div>
  );
}
