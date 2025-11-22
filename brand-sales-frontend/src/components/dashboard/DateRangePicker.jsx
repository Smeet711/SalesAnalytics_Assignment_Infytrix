import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const DateRangePicker = ({ startDate, endDate, onDateChange }) => {
  const [tempStartDate, setTempStartDate] = useState(startDate);
  const [tempEndDate, setTempEndDate] = useState(endDate);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [isEndOpen, setIsEndOpen] = useState(false);

  const handleStartApply = () => {
    if (tempStartDate && tempEndDate) {
      onDateChange(tempStartDate, tempEndDate);
      setIsStartOpen(false);
    }
  };

  const handleEndApply = () => {
    if (tempStartDate && tempEndDate) {
      onDateChange(tempStartDate, tempEndDate);
      setIsEndOpen(false);
    }
  };

  return (
    <div className="bg-card rounded-xl shadow-sm p-6 border border-border">
      <h2 className="text-lg font-semibold text-foreground mb-4">Date Range</h2>
      <div className="flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="text-sm font-medium text-muted-foreground mb-2 block">
            Start Date
          </label>
          <Popover open={isStartOpen} onOpenChange={setIsStartOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left hover:bg-black font-normal",
                  !startDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4 text-white" />
                {startDate ? <span className="text-white">{format(startDate, "PPP")}</span> : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={tempStartDate}
                onSelect={setTempStartDate}
                initialFocus
                className="pointer-events-auto"
              />
              <div className="p-3 border-t border-border">
                <Button onClick={handleStartApply} className="w-full" size="sm">
                  Apply
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="text-sm font-medium text-muted-foreground mb-2 block">
            End Date
          </label>
          <Popover open={isEndOpen} onOpenChange={setIsEndOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left hover:bg-black font-normal",
                  !endDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4 text-white" />
                {endDate ? <span className="text-white">{format(endDate, "PPP")}</span> : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={tempEndDate}
                onSelect={setTempEndDate}
                initialFocus
                className="pointer-events-auto"
                disabled={(date) => tempStartDate && date < tempStartDate}
              />
              <div className="p-3 border-t border-border">
                <Button onClick={handleEndApply} className="w-full" size="sm">
                  Apply
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
};

export default DateRangePicker;
