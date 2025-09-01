interface User {
  id: number;
  data: Date;
  km: string;
}

interface TabelProps {
  list: User;
  handleDelete: (id: number) => void;
  handleEdit: (id: number) => void;
}

export default function Tabel({ list, handleDelete, handleEdit }: TabelProps) {
  const formatDate = (date: Date) => {
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  return (
    <div className="box">
      <div className="desk">
        <p>Дата (ДД.ММ.ГГ)</p>
        <p>Пройдено</p>
        <p>Действия</p>
      </div>
      <main className="mainDesk">
        <p>{formatDate(list.data)}</p>
        <p>{list.km} км</p>
        <div className="button__box">
          <button type="button" onClick={() => handleEdit(list.id)}>
            ред
          </button>
          <button
            type="button"
            onClick={() => {
              handleDelete(list.id);
            }}
          >
            удалить
          </button>
        </div>
      </main>
    </div>
  );
}
