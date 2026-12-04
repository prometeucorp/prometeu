//! Permission policy and frozen profiles for conversations from earlier versions.
use crate::board::Choice;
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Clone, Copy, PartialEq, Eq, Default)]
#[serde(rename_all = "snake_case")]
pub enum Permission {
    #[default]
    Ask,
    Auto,
}

#[derive(Serialize, Deserialize, Clone, PartialEq)]
pub struct Profile {
    pub id: String,
    pub name: String,
    pub prompt: String,
    pub choice: Choice,
    pub mcp: Option<Vec<String>>,
    pub plugins: Option<Vec<String>>,
    pub skills: Vec<String>,
    pub permission: Permission,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct Run {
    pub command: String,
    pub profile: Profile,
    pub paused: bool,
    pub done: bool,
    /// Unused since PR monitoring was removed; still written so earlier versions can read the board.
    #[serde(default)]
    pub turns: u32,
    #[serde(default)]
    pub checked_at: u64,
    pub error: Option<String>,
}
