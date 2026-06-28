import { SupportedLanguage } from '../types';

export type LanguageMeta = {
  id: SupportedLanguage;
  label: string;
  extension: string;
  monacoLanguage: string;
  judge0Id: number;
  template: string;
};

export const languages: LanguageMeta[] = [
  {
    id: 'python',
    label: 'Python',
    extension: 'py',
    monacoLanguage: 'python',
    judge0Id: 71,
    template: `import sys

def solve():
    name = sys.stdin.readline().strip() or "CodeForge"
    print(f"Hello, {name}!")

if __name__ == "__main__":
    solve()
`
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    extension: 'js',
    monacoLanguage: 'javascript',
    judge0Id: 63,
    template: `const input = require("fs").readFileSync(0, "utf8").trim();
const name = input || "CodeForge";
console.log(\`Hello, \${name}!\`);
`
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    extension: 'ts',
    monacoLanguage: 'typescript',
    judge0Id: 74,
    template: `const input: string = require("fs").readFileSync(0, "utf8").trim();
const name = input || "CodeForge";
console.log(\`Hello, \${name}!\`);
`
  },
  {
    id: 'cpp',
    label: 'C++',
    extension: 'cpp',
    monacoLanguage: 'cpp',
    judge0Id: 54,
    template: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string name;
    getline(cin, name);
    if (name.empty()) name = "CodeForge";
    cout << "Hello, " << name << "!\\n";
    return 0;
}
`
  },
  {
    id: 'c',
    label: 'C',
    extension: 'c',
    monacoLanguage: 'c',
    judge0Id: 50,
    template: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[128];
    if (!fgets(name, sizeof(name), stdin)) {
        strcpy(name, "CodeForge");
    }
    name[strcspn(name, "\\n")] = 0;
    if (strlen(name) == 0) strcpy(name, "CodeForge");
    printf("Hello, %s!\\n", name);
    return 0;
}
`
  },
  {
    id: 'java',
    label: 'Java',
    extension: 'java',
    monacoLanguage: 'java',
    judge0Id: 62,
    template: `import java.io.BufferedReader;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String name = reader.readLine();
        if (name == null || name.isBlank()) name = "CodeForge";
        System.out.println("Hello, " + name + "!");
    }
}
`
  },
  {
    id: 'go',
    label: 'Go',
    extension: 'go',
    monacoLanguage: 'go',
    judge0Id: 60,
    template: `package main

import (
    "bufio"
    "fmt"
    "os"
    "strings"
)

func main() {
    reader := bufio.NewReader(os.Stdin)
    name, _ := reader.ReadString('\\n')
    name = strings.TrimSpace(name)
    if name == "" {
        name = "CodeForge"
    }
    fmt.Printf("Hello, %s!\\n", name)
}
`
  },
  {
    id: 'rust',
    label: 'Rust',
    extension: 'rs',
    monacoLanguage: 'rust',
    judge0Id: 73,
    template: `use std::io::{self, Read};

fn main() {
    let mut input = String::new();
    io::stdin().read_to_string(&mut input).unwrap();
    let name = input.trim();
    let name = if name.is_empty() { "CodeForge" } else { name };
    println!("Hello, {}!", name);
}
`
  },
  {
    id: 'php',
    label: 'PHP',
    extension: 'php',
    monacoLanguage: 'php',
    judge0Id: 68,
    template: `<?php
$name = trim(stream_get_contents(STDIN));
if ($name === "") {
    $name = "CodeForge";
}
echo "Hello, {$name}!\\n";
`
  }
];

export const getLanguage = (id: SupportedLanguage) =>
  languages.find((language) => language.id === id) ?? languages[0];
