#include<stdio.h>
#include "playlist.h"
using namespace std;

Playlist::Playlist() {
    head = NULL;
    tail = NULL;
    current = NULL;
}

void Playlist::addSong(Song s){
    if(head==NULL){
        Node* first=new Node(s);
        first->next=NULL;
        first->prev=NULL;
        head=first;
        tail=first;
        return;
    }
    
    Node* temp=head;
    while(temp->next!=NULL){
        temp=temp->next;
    }
    //creating a node
    Node* NewNode=new Node(s);
    NewNode->prev=temp;
    temp->next=NewNode;
    NewNode->next=NULL;
    tail=NewNode;


}
void Playlist::play() {}
void Playlist::next() {}
void Playlist::prev() {}