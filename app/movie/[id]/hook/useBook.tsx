import { useState } from "react";

export const useBook = () => {
  const [date, setDate] = useState<number | null>(null);
  const [time, setTime] = useState<number>(0);
  const [seat, setSeat] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  

  const handleDate = (value: number) => {
    setDate(value);
    setTime(0);
    setSeat([]);
    
  };

  const handleTime = (value: number) => {
    setTime(value);
    setSeat([]);
  };

  const handleSeat = (value: string[]) => setSeat(value);
  const toggleOpen = () => setIsOpen((open) => !open);

  return {
    handleDate,
    handleTime,
    handleSeat,
    toggleOpen,
    time,
    seat,
    isOpen,
    date,
  };
};
