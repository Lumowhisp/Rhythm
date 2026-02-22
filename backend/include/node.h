#include "song.h"
class Node{
    public:
    Song data;
    Node* prev;
    Node* next;
    Node(Song s);
};