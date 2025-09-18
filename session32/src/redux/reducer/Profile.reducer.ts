const user = [
  {
    id: 1,
    name: "Nguyễn Văn Nam",
    sex: "Nam",
    dateOfBirth: "20/03/2023",
    address: "Thanh Xuân, Hà Nội",
  },
  {
    id: 2,
    name: "Nguyễn Văn B",
    sex: "Nữ",
    dateOfBirth: "20/03/2023",
    address: "Cầu Giấy, Hà Nội",
  },
];

const profileReducer = (state = user) => {
  return state;
};

export default profileReducer;
