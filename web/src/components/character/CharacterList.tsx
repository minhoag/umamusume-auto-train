import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useMemo, useState } from "react";

import characterList from "../../../../data/character.json";
type Character = {
  name: string;
  value: string;
};

type Props = {
  selectedCharacter: string | null;
  selectCharacter: (character: string) => void;
  clearFocusTraining: () => void;
};

export default function CharacterList({ selectedCharacter, selectCharacter, clearFocusTraining }: Props) {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const characters = characterList as Character[];

  const selectedCharacterName = useMemo(() => {
    if (!selectedCharacter) return null;
    const character = characters.find(char => char.value === selectedCharacter);
    return character ? character.name : selectedCharacter;
  }, [selectedCharacter, characters]);

  const filtered = useMemo(() => {
    return characters.filter((character) =>
      character.name.toLowerCase().includes(search.toLowerCase()) &&
      character.value !== selectedCharacter
    );
  }, [characters, search, selectedCharacter]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleCharacterSelect = (characterValue: string) => {
    selectCharacter(characterValue);
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col gap-2">
      <div>
        <p className="text-xl mb-4">Focus Training</p>
        <span>This will focus to automaically select one character. Leave empty to disable.</span>
      </div>
      <div className="space-x-2">
        <span className="font-semibold">Selected Character:</span>
        <span>{selectedCharacterName || "No character selected (feature disabled)"}</span>
      </div>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button className="cursor-pointer font-semibold">Select Character</Button>
        </DialogTrigger>
        <DialogContent className="min-h-[512px] max-w-4xl">
          <DialogHeader>
            <DialogTitle>Characters List</DialogTitle>
          </DialogHeader>

          <div className="min-h-[400px]">
            {/* CHARACTER LIST */}
            <div className="w-full flex flex-col">
              <Input placeholder="Search..." type="search" value={search} onChange={handleSearch} />

              <div className="mt-4 grid grid-cols-3 gap-4 overflow-auto pr-2 max-h-[420px]">
                {filtered.map((character) => (
                  <div key={character.value} className="w-full border-2 border-border rounded-lg px-3 py-2 cursor-pointer hover:border-neutral-600 transition" onClick={() => handleCharacterSelect(character.value)}>
                    <p className="text-lg font-semibold">{character.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <Button variant="outline" className="cursor-pointer font-semibold" onClick={clearFocusTraining}>Clear Selection</Button>
    </div>
  );
}
