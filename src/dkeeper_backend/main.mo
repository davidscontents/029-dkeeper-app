import Debug "mo:base/Debug";
import List "mo:base/List";

persistent actor DKeeper {
  public type Note = {
    title : Text;
    content : Text;
  };

  stable var notes : List.List<Note> = List.nil<Note>();
  // notes := List.nil<Note>();

  public func createNote(titleText : Text, contentText : Text) {
    let newNote : Note = {
      title = titleText;
      content = contentText;
    };

    notes := List.push(newNote, notes);
    Debug.print(debug_show (notes));
  };

  public query func readNotes() : async [Note] {
    return List.toArray(notes);
  };

  public func deleteNote(id : Nat) {
    let headPart = List.take(notes, (id));
    let tailPart = List.drop(notes, (id + 1));
    notes := List.append(headPart, tailPart);
  };
};
