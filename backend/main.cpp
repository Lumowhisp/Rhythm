#include <iostream>
#include "include/playlist.h"

using namespace std;

int main() {
    Playlist p;

    p.addSong(Song("Believer", "Imagine Dragons"));
    p.addSong(Song("Numb", "Linkin Park"));
    p.addSong(Song("Faded", "Alan Walker"));
    cout << "Songs added successfully!" << endl;

    // p.play();   // Believer
    // p.next();   // Numb
    // p.next();   // Faded
    // p.prev();   // Numb

    return 0;
}