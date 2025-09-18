import React from "react";
import { useSelector } from "react-redux";

export default function ListUser() {
  const profile = useSelector((state) => state.profile);
  return (
    <div>
      <table border="1px">
        <thead>
          <tr>
            <th style={{padding: "8px"}}>Id</th>
            <th style={{padding: "8px"}}>Name</th>
            <th style={{padding: "8px"}}>Sex</th>
            <th style={{padding: "8px"}}>Date Of Birth</th>
            <th style={{padding: "8px"}}>Address</th>
            <th style={{padding: "8px"}}>Option</th>
          </tr>
        </thead>
        <tbody>
          {profile.map((prof) => (
            <tr>
              <td style={{padding: "8px"}}>{prof.id}</td>
              <td style={{padding: "8px"}}>{prof.name}</td>
              <td style={{padding: "8px"}}>{prof.sex}</td>
              <td style={{padding: "8px"}}>{prof.dateOfBirth}</td>
              <td style={{padding: "8px"}}>{prof.address}</td>
              <td style={{padding: "8px"}}>
              <button>Sửa</button>
              <button>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
