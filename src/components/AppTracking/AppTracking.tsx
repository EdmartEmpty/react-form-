import { useState } from "react";
import "./AppTracking.css";
import Tabel from "../Tabel/Tabel";

interface TrackingItem {
  id: number;
  data: Date;
  km: string;
}

export default function AppTracking() {
  const [state, setState] = useState<TrackingItem[]>([]);
  const [nextId, setNextId] = useState(1);

  function handlySubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = event.currentTarget;
    const dataForm = new FormData(target);

    const fromData = dataForm.get("data")?.toString() || "";
    const fromKm = dataForm.get("km")?.toString() || "";

    if(isNaN(Number(fromData))){
      alert("Водить можно только дату формата ДД.ММ.ГГ");
      target.reset();
      return
    }

    const day = Number(fromData.slice(0, 2)) || 1;
    const month = Number(fromData.slice(2, 4)) - 1 || 0;
    const year = Number(fromData.slice(4, 8)) || 2000;

    const track: TrackingItem = {
      data: new Date(year, month, day),
      km: fromKm,
      id: nextId,
    };

    setState((prev) => {
      const findIndex = prev.findIndex(
        (el) => el.data.getTime() === track.data.getTime()
      );

      if (findIndex >= 0) {
        const updatedState = prev.map((item, index) => {
          if (index === findIndex) {
            const numberEl = Number(item.km) || 0;
            const numberTrack = Number(track.km) || 0;
            return {
              ...item,
              km: String(numberEl + numberTrack),
            };
          }
          return item;
        });
        return updatedState;
      } else {
        const newState = [...prev, track];
        newState.sort((a, b) => b.data.getTime() - a.data.getTime());
        return newState;
      }
    });

    setNextId((prev) => prev + 1);
    target.reset();
  }

  const handleEdit = (id: number) => {
    const promtData = prompt();
    if (isNaN(Number(promtData))) {
      alert("Добавлять можно только числа");
      return;
    } 

    setState((prev) => {
      const newMap = prev.map((el) => {
        if (el.id === id) {
          const kmFromEl = Number(el.km);
          const kmFromPromt = Number(promtData);
          return {
            ...el,
            km: String(kmFromPromt + kmFromEl),
          };
        }
        return el;
      });
      return newMap;
    });
  };

  const handleDelete = (id: number) => {
    setState((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <form onSubmit={handlySubmit}>
        <p>Дата (ДДММГГГГ)</p>
        <input name="data" type="text" maxLength={8} placeholder="01012023" />
        <p>Пройдено км</p>
        <input name="km" type="number" placeholder="10" />
        <button type="submit">OK</button>
      </form>

      {state.map((item) => (
        <Tabel
          key={item.id}
          list={item}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />
      ))}
    </>
  );
}
