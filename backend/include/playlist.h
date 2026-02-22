#include "node.h"
class Playlist{
    private:
    Node* head;
    Node* tail;
    Node* current;
    public:
    Playlist();
    void addSong(Song s);
    void play();
    void next();
    void prev();
    
};