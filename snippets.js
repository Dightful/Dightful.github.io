window.PORTFOLIO_SNIPPETS = [
  {
    "start": 41,
    "id": "ir-replay",
    "filename": "gpio.c",
    "language": "C",
    "code": "int gpio_input_open(gpio_input_t *g, const char *chip, unsigned pin) {\n    struct gpioevent_request request = {0};\n    int fd = open(chip, O_RDONLY | O_CLOEXEC);\n    if (fd < 0) return -1;\n    request.lineoffset = pin;\n    request.handleflags = GPIOHANDLE_REQUEST_INPUT;\n    request.eventflags = GPIOEVENT_REQUEST_BOTH_EDGES;\n    snprintf(request.consumer_label, sizeof(request.consumer_label), \"irled-ir\");\n    int rc = ioctl(fd, GPIO_GET_LINEEVENT_IOCTL, &request); close(fd);\n    if (rc < 0) return -1;\n    g->fd = request.fd; return 0;\n}"
  },
  {
    "start": 16,
    "id": "diagnostics",
    "filename": "diagnostics.c",
    "language": "C",
    "code": "static int set_led(int on)\n{\n    FILE *led = fopen(led_path, \"w\");\n    if (led == NULL) {\n        perror(\"Cannot open LED interface\");\n        return 1;\n    }\n\n    if (fprintf(led, \"%d\\n\", on) < 0) {\n        perror(\"Cannot write LED state\");\n        fclose(led);\n        return 1;\n    }\n    if (fclose(led) != 0) {\n        perror(\"Cannot close LED interface\");\n        return 1;\n    }\n    return 0;\n}"
  },
  {
    "start": 14,
    "id": "route",
    "filename": "RoutePlanningService.cs",
    "code": "public sealed class RoutePlanningService(IRouteGateway gateway)\n{\n    private readonly IRouteGateway _gateway = gateway ?? throw new ArgumentNullException(nameof(gateway));\n    public Task<RoutePlan> GenerateAsync(RouteRequest request, CancellationToken cancellationToken = default)\n    {\n        ArgumentNullException.ThrowIfNull(request);\n        cancellationToken.ThrowIfCancellationRequested();\n        _ = RouteProfileStrategy.For(request.Mode);\n        return _gateway.GenerateAsync(request, cancellationToken);\n    }\n}",
    "language": "C#"
  },
  {
    "start": 55,
    "id": "genetic",
    "filename": "genetic_algorithm.py",
    "code": "    @staticmethod\n    def _ordered_crossover(parent_one, parent_two):\n        start, end = sorted(random.sample(range(len(parent_one)), 2))\n\n        def make_child(segment_parent, fill_parent):\n            child = [None] * len(segment_parent)\n            preserved_segment = segment_parent[start : end + 1]\n            child[start : end + 1] = preserved_segment\n\n            remaining_genes = []\n            for gene in fill_parent:\n                if gene not in preserved_segment:\n                    remaining_genes.append(gene)\n\n            # Fill after the preserved segment, wrapping around to the start.\n            fill_positions = list(range(end + 1, len(child))) + list(range(start))\n            for index, position in enumerate(fill_positions):\n                child[position] = remaining_genes[index]\n\n            return \"\".join(child)\n\n        return (\n            make_child(parent_one, parent_two),\n            make_child(parent_two, parent_one),\n        )",
    "language": "Python"
  },
  {
    "start": 202,
    "id": "enigma",
    "filename": "EnigmaMachine.cpp",
    "code": "    int Rotor_Traversal(char(&rotorN_letters)[26], int shift_of_rotorN, int last_updated_index_new_letterN_alphabet, char(&indexing_array)[26], bool left_direction) {\n\n\n        //Finding the letter at that index\n        char rotorN_corresponding_letter;\n\n\n        if (left_direction == false) {\n            // if last_updated_index_new_letterN_alphabet + shift_of_rotorN > 26 then minus 26 until it is.\n\n            int combined_index = last_updated_index_new_letterN_alphabet + shift_of_rotorN;\n\n            while (combined_index < 0) {\n                combined_index = combined_index + 26;\n            }\n\n            while (combined_index > 25) {\n                combined_index = combined_index - 26;\n            }\n\n            rotorN_corresponding_letter = rotorN_letters[combined_index];\n        }\n        else {\n\n            while (last_updated_index_new_letterN_alphabet < 0) {\n                last_updated_index_new_letterN_alphabet = last_updated_index_new_letterN_alphabet + 26;\n            }\n\n            while (last_updated_index_new_letterN_alphabet > 25) {\n                last_updated_index_new_letterN_alphabet = last_updated_index_new_letterN_alphabet - 26;\n            }\n\n            rotorN_corresponding_letter = rotorN_letters[last_updated_index_new_letterN_alphabet];\n        }\n\n        //This is the index of that letter from the array\n        char* rotor2_target_ptr = find(&indexing_array[0], indexing_array + 26, rotorN_corresponding_letter);\n        int index_new_letterN_alphabet = rotor2_target_ptr - indexing_array;\n\n        // Accounting for any inital starting point shift\n        if (left_direction == true) {\n            index_new_letterN_alphabet = index_new_letterN_alphabet - shift_of_rotorN;\n        }\n        else {\n            index_new_letterN_alphabet = index_new_letterN_alphabet;// +shift_of_rotorN;\n\n        }\n\n        return index_new_letterN_alphabet;\n    }",
    "language": "C++"
  },
  {
    "start": 6,
    "id": "sorting",
    "filename": "quick_sort.py",
    "code": "    # Choose the rightmost element as pivot\n    pivot = array[high]\n \n    # Pointer for greater element\n    i = low - 1\n \n    # Traverse through all elements\n    # compare each element with pivot\n    for j in range(low, high):\n        if array[j] <= pivot:\n            # If element smaller than pivot is found\n            # swap it with the greater element pointed by i\n            i = i + 1\n \n            # Swapping element at i with element at j\n            (array[i], array[j]) = (array[j], array[i])\n            \n\n            #creating_images_in_sorting_stage.creating_image(new_dict,file,x,y,w2)\n \n    # Swap the pivot element with\n    # e greater element specified by i\n    (array[i + 1], array[high]) = (array[high], array[i + 1])",
    "language": "Python"
  },
  {
    "start": 102,
    "id": "2048",
    "filename": "Program.cs",
    "code": "        public int[] MovingAllTheNumbersLeft(int[] arr)\n        {\n            int change = 0;\n            for (int i = (arr.Length - 1); i > -1; i--)\n            {\n                if (i != 0)\n                {\n                    if (arr[i] != 0 & arr[i - 1] == 0)\n                    {\n                        arr[i - 1] = arr[i];\n                        arr[i] = 0;\n                        change++;\n                    }\n                }\n\n            }\n            if (change != 0)\n            {\n                return MovingAllTheNumbersLeft(arr);\n            }\n            else\n            {\n                return arr;\n            }\n        }\n",
    "language": "C#"
  },
  {
    "start": 153,
    "id": "snake",
    "filename": "SnakeGameConsoleApplication.cpp",
    "code": "void logic()\n{\n\n    // Update tail positions\n    for (int i = ntail - 1; i > 0; --i)\n    {\n        tailLengthx[i] = tailLengthx[i - 1];\n        tailLengthy[i] = tailLengthy[i - 1];\n    }\n\n    // Move the head to the new position\n    tailLengthx[0] = x;\n    tailLengthy[0] = y;\n\n\n    // Move the head based on the direction\n    switch (dir)\n    {\n    case UP:\n        sleep(0.03);\n        y--;\n        break;\n    case DOWN:\n        sleep(0.03);\n        y++;\n        break;\n    case LEFT:\n        x--;\n        break;\n    case RIGHT:\n        x++;\n        break;\n    default:\n        break;\n    }\n\n    // Check for collisions with the borders\n    if (x < 0 || x > width || y < 0 || y > height)\n    {\n        gameover = true;\n    }\n\n    // Check for collisions with the tail\n    for (int i = 0; i < ntail; i++)\n    {\n        if (x == tailLengthx[i] && y == tailLengthy[i])\n        {\n            gameover = true;\n        }\n    }\n\n    // Check for collision with food and update score\n    if (x == foodx && y == foody)\n    {\n        score += 10;\n        foodx = rand() % width;\n        foody = rand() % height;\n        ntail++;\n    }\n}\n",
    "language": "C++"
  },
  {
    "start": 127,
    "id": "cards",
    "filename": "Player.java",
    "code": "    // Main execution method for the player's thread.\n    @Override\n    public synchronized void run() {\n        // Logs the initial hand dealt to the player.\n        logAction(\"player \" + id + \" initial hand \" + hand + \"\\n\");\n\n        // Checks if the player has a winning hand immediately after receiving cards.\n        if (hasWinningHand()) {\n            cardgame.setGameWon(); // Marks the game as won.\n            declareWin(); // Calls the method to declare the win for this player to the other players.\n            return; // Exits the thread.\n        }\n\n        // Main game loop: Executes until the game is won.\n        // While loop uses the method getGameWon in the cardgame object. To see if the game has been won or not.\n        while (!cardgame.getGameWon()) {\n            // Draws a card from the left deck.\n            Card drawnCard = drawCard();\n            if (drawnCard == null) continue; // Skips if no card is drawn.\n\n            hand.add(drawnCard); // Adds the drawn card to the hand.\n            logAction(\"player \" + id + \" draws a \" + drawnCard.getValue() + \" from deck \" + id); // Logs the card drawn.\n\n            // Finds a card in the hand that is not of the player's preferred value.\n            Random random = new Random();\n            List<Card> nonPreferredCards = hand.stream()            // Creates a list of all the non preferred cards.\n                    .filter(card -> card.getValue() != preferredValue)\n                    .collect(Collectors.toList());\n            Card discardCard = nonPreferredCards.get(random.nextInt(nonPreferredCards.size())); // Chooses a random card from the list of non preferred cards.\n\n            discardCard(discardCard); // Discards that card to the right deck.\n            hand.remove(discardCard); // Removes the selected card from the hand.\n            // Logs these actions.\n            logAction(\"player \" + id + \" discards a \" + discardCard.getValue() + \" to deck \" + ((id % 4) + 1));\n            logAction(\"player \" + id + \" current hand is \" + hand + \"\\n\");\n\n            // Checks if the player has a winning hand.\n            if (!cardgame.getGameWon() && hasWinningHand()) {\n                cardgame.setGameWon(); // Marks the game as won. By calling the setGameWon in the CardGame object.\n                declareWin(); // Declares the win for this player.\n                return; // Exits the thread.\n            }\n        }\n        return; // Exits the thread.\n    }",
    "language": "Java"
  },
  {
    "start": 521,
    "id": "poetry",
    "filename": "index.html",
    "code": "  try {\n    let url = `https://api.datamuse.com/words?rel_rhy=${encodeURIComponent(word)}&md=d&max=20`;\n    let res = await fetch(url);\n    let data = await res.json();\n\n    if (!data.length) {\n      url = `https://api.datamuse.com/words?rel_nry=${encodeURIComponent(word)}&md=d&max=20`;\n      res = await fetch(url);\n      data = await res.json();\n    }\n\n    document.getElementById(loadId)?.remove();\n\n    if (!data.length) {\n      renderRhymeGroup(word, [{ word: '(none found)', def: 'try a different word' }], []);\n      return;\n    }\n\n    const allRhymes = data.map(item => {\n      const defs = item.defs || [];\n      const def  = defs.length ? defs[0].split('\\t').pop() : 'no definition available';\n      return { word: item.word, def: def.charAt(0).toUpperCase() + def.slice(1) };\n    });\n\n    const initial = allRhymes.slice(0, initialCount);\n    const rest    = allRhymes.slice(initialCount);\n    renderRhymeGroup(word, initial, rest);",
    "language": "JavaScript"
  }
];
