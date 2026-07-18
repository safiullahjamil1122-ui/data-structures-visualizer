// DOM Elements
const keyInputElement = document.getElementById('element-key');
const keyInputGroup = document.getElementById('key-input-group');
const inputElement = document.getElementById('element-value');
const statusMessage = document.getElementById('status-message');
const visContainer = document.getElementById('visualization-container');
const currentDsTitle = document.getElementById('current-ds-title');
const complexityBadge = document.getElementById('complexity-badge');

// DS Selector
const dsButtons = document.querySelectorAll('.ds-selector button');
const arrayControls = document.getElementById('array-controls');
const stackControls = document.getElementById('stack-controls');
const queueControls = document.getElementById('queue-controls');
const hashControls = document.getElementById('hash-controls');
const treeControls = document.getElementById('tree-controls');

// Action Buttons
const btnInsertEnd = document.getElementById('btn-insert-end');
const btnInsertStart = document.getElementById('btn-insert-start');
const btnRemoveEnd = document.getElementById('btn-remove-end');
const btnRemoveStart = document.getElementById('btn-remove-start');
const btnPush = document.getElementById('btn-push');
const btnPop = document.getElementById('btn-pop');
const btnEnqueue = document.getElementById('btn-enqueue');
const btnDequeue = document.getElementById('btn-dequeue');
const btnHashPut = document.getElementById('btn-hash-put');
const btnHashRemove = document.getElementById('btn-hash-remove');
const btnTreeInsert = document.getElementById('btn-tree-insert');
const btnTreeReset = document.getElementById('btn-tree-reset');

// --- State ---
let currentDS = 'array'; // 'array' | 'stack' | 'queue' | 'hash' | 'tree'
let data = [10, 20, 30]; // Used for Array, Stack, Queue
let hashTable = Array.from({ length: 5 }, () => []);

// Tree State
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}
let bstRoot = null;

function initBST() {
  bstRoot = new TreeNode(20);
  bstRoot.left = new TreeNode(10);
  bstRoot.right = new TreeNode(30);
  bstRoot.left.left = new TreeNode(5);
  bstRoot.left.right = new TreeNode(15);
}

// --- Utilities ---
function setStatus(msg, type = 'info') {
  statusMessage.textContent = `> ${msg}`;
}

function setComplexity(complex, isWarn = false) {
  complexityBadge.textContent = complex;
  if (isWarn) {
    complexityBadge.classList.add('warn');
  } else {
    complexityBadge.classList.remove('warn');
  }
}

function getInputValue(isNumber = false) {
  const val = inputElement.value.trim();
  if (!val) {
    setStatus('Please enter a value.', 'error');
    return null;
  }
  inputElement.value = '';
  return isNumber ? parseInt(val, 10) : val;
}

function getKeyValue() {
  const key = keyInputElement.value.trim();
  if (!key) {
    setStatus('Please enter a key.', 'error');
    return null;
  }
  keyInputElement.value = '';
  return key;
}

function simpleHash(key) {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash += key.charCodeAt(i);
  }
  return hash % hashTable.length;
}

// --- Render Logic ---
function renderData() {
  visContainer.innerHTML = '';
  visContainer.className = 'visualization-container';

  if (currentDS === 'hash') {
    visContainer.classList.add('ds-hash');
    renderHash();
    return;
  }
  
  if (currentDS === 'tree') {
    visContainer.classList.add('ds-tree');
    if (bstRoot) {
      visContainer.appendChild(createTreeNodeDOM(bstRoot));
    }
    return;
  }
  
  if (currentDS === 'stack') visContainer.classList.add('ds-stack');
  if (currentDS === 'queue') visContainer.classList.add('ds-queue');

  data.forEach((val, index) => {
    const el = document.createElement('div');
    el.className = 'ds-element';
    el.textContent = val;
    
    if (currentDS === 'array') {
      const idx = document.createElement('div');
      idx.className = 'index-label';
      idx.textContent = index;
      el.appendChild(idx);
    }

    if (currentDS === 'stack' && index === data.length - 1) {
      const ptr = document.createElement('div');
      ptr.className = 'pointer-label';
      ptr.textContent = 'TOP';
      el.appendChild(ptr);
    }

    if (currentDS === 'queue') {
      if (index === 0) {
        const ptrF = document.createElement('div');
        ptrF.className = 'pointer-label';
        ptrF.textContent = 'FRONT';
        ptrF.style.top = '-30px';
        el.appendChild(ptrF);
      }
      if (index === data.length - 1) {
        const ptrR = document.createElement('div');
        ptrR.className = 'pointer-label';
        ptrR.textContent = 'REAR';
        ptrR.style.bottom = '-30px';
        ptrR.style.top = 'auto';
        ptrR.style.color = '#f43f5e';
        ptrR.style.background = 'rgba(244, 63, 94, 0.1)';
        el.appendChild(ptrR);
      }
    }

    visContainer.appendChild(el);
  });
}

function renderHash() {
  hashTable.forEach((bucket, index) => {
    const row = document.createElement('div');
    row.className = 'hash-bucket';
    
    const idx = document.createElement('div');
    idx.className = 'bucket-index';
    idx.textContent = index;
    row.appendChild(idx);

    const chain = document.createElement('div');
    chain.className = 'bucket-chain';

    bucket.forEach(item => {
      const el = document.createElement('div');
      el.className = 'ds-element';
      
      const keyLabel = document.createElement('div');
      keyLabel.className = 'hash-key';
      keyLabel.textContent = `Key: ${item.key}`;
      
      const valLabel = document.createElement('div');
      valLabel.textContent = item.value;
      
      el.appendChild(keyLabel);
      el.appendChild(valLabel);
      chain.appendChild(el);
    });

    row.appendChild(chain);
    visContainer.appendChild(row);
  });
}

function createTreeNodeDOM(node) {
  if (!node) return null;

  const wrapper = document.createElement('div');
  wrapper.className = 'tree-node-wrapper';

  const element = document.createElement('div');
  element.className = 'ds-element tree-node';
  element.textContent = node.value;
  wrapper.appendChild(element);

  if (node.left || node.right) {
    const childrenContainer = document.createElement('div');
    childrenContainer.className = 'tree-children';

    if (node.left) {
      childrenContainer.appendChild(createTreeNodeDOM(node.left));
    } else {
      const empty = document.createElement('div');
      empty.className = 'tree-empty';
      empty.textContent = '∅';
      childrenContainer.appendChild(empty);
    }

    if (node.right) {
      childrenContainer.appendChild(createTreeNodeDOM(node.right));
    } else {
      const empty = document.createElement('div');
      empty.className = 'tree-empty';
      empty.textContent = '∅';
      childrenContainer.appendChild(empty);
    }

    wrapper.appendChild(childrenContainer);
  }

  return wrapper;
}

function insertBST(root, value) {
  if (root === null) return new TreeNode(value);
  if (value < root.value) {
    root.left = insertBST(root.left, value);
  } else if (value > root.value) {
    root.right = insertBST(root.right, value);
  }
  return root;
}


// --- Event Listeners ---
// ... Array/Stack/Queue/Hash events remain identical ...
btnInsertEnd.addEventListener('click', () => {
  const val = getInputValue(); if(!val) return;
  data.push(val); setStatus(`Inserted ${val} at the end.`); setComplexity('O(1) Amortized'); renderData();
});
btnInsertStart.addEventListener('click', () => {
  const val = getInputValue(); if(!val) return;
  data.unshift(val); setStatus(`Inserted ${val} at index 0.`); setComplexity('O(n)', true); renderData();
});
btnRemoveEnd.addEventListener('click', () => {
  if(data.length === 0) return;
  data.pop(); setStatus(`Removed from end.`); setComplexity('O(1)'); renderData();
});
btnRemoveStart.addEventListener('click', () => {
  if(data.length === 0) return;
  data.shift(); setStatus(`Removed from start.`); setComplexity('O(n)', true); renderData();
});

btnPush.addEventListener('click', () => {
  const val = getInputValue(); if(!val) return;
  data.push(val); setStatus(`Pushed ${val}.`); setComplexity('O(1)'); renderData();
});
btnPop.addEventListener('click', () => {
  if(data.length === 0) return;
  data.pop(); setStatus(`Popped.`); setComplexity('O(1)'); renderData();
});

btnEnqueue.addEventListener('click', () => {
  const val = getInputValue(); if(!val) return;
  data.push(val); setStatus(`Enqueued ${val}.`); setComplexity('O(1)'); renderData();
});
btnDequeue.addEventListener('click', () => {
  if(data.length === 0) return;
  data.shift(); setStatus(`Dequeued.`); setComplexity('O(1)'); renderData();
});

btnHashPut.addEventListener('click', () => {
  const key = getKeyValue(); const val = getInputValue();
  if(!key || !val) return;
  const idx = simpleHash(key);
  const existing = hashTable[idx].find(i => i.key === key);
  if(existing) existing.value = val; else hashTable[idx].push({ key, value: val });
  setStatus(`Put key "${key}".`); setComplexity('O(1) Avg'); renderData();
});
btnHashRemove.addEventListener('click', () => {
  const key = getKeyValue(); if(!key) return;
  const idx = simpleHash(key);
  const itemIndex = hashTable[idx].findIndex(i => i.key === key);
  if(itemIndex > -1) { hashTable[idx].splice(itemIndex, 1); setStatus(`Removed "${key}".`); setComplexity('O(1) Avg'); renderData(); }
});

// Tree Events
btnTreeInsert.addEventListener('click', () => {
  const val = getInputValue(true);
  if (isNaN(val)) return setStatus('BST requires numeric values.', 'error');
  
  if (!bstRoot) {
    bstRoot = new TreeNode(val);
  } else {
    insertBST(bstRoot, val);
  }
  
  setStatus(`Inserted ${val} into BST. Average O(log n), Worst O(n).`);
  setComplexity('O(log n) Avg');
  renderData();
});

btnTreeReset.addEventListener('click', () => {
  initBST();
  setStatus('Tree reset to default state.');
  setComplexity('O(1)');
  renderData();
});


// --- Mode Switching ---
dsButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    dsButtons.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    
    currentDS = e.target.dataset.ds;
    
    // Hide all
    [arrayControls, stackControls, queueControls, hashControls, treeControls].forEach(el => el.classList.add('hidden'));
    keyInputGroup.style.display = 'none';

    if (currentDS === 'array') {
      currentDsTitle.textContent = 'Array Visualization';
      arrayControls.classList.remove('hidden');
      setStatus('Switched to Array mode.');
      data = [10, 20, 30];
    } else if (currentDS === 'stack') {
      currentDsTitle.textContent = 'Stack Visualization';
      stackControls.classList.remove('hidden');
      setStatus('Switched to Stack mode (LIFO).');
      data = [10, 20, 30];
    } else if (currentDS === 'queue') {
      currentDsTitle.textContent = 'Queue Visualization';
      queueControls.classList.remove('hidden');
      setStatus('Switched to Queue mode (FIFO).');
      data = [10, 20, 30];
    } else if (currentDS === 'hash') {
      currentDsTitle.textContent = 'Hash Table (Chaining)';
      hashControls.classList.remove('hidden');
      keyInputGroup.style.display = 'flex';
      setStatus('Switched to Hash Table mode.');
      hashTable = Array.from({ length: 5 }, () => []);
    } else if (currentDS === 'tree') {
      currentDsTitle.textContent = 'Binary Search Tree';
      treeControls.classList.remove('hidden');
      setStatus('Switched to BST mode. Values must be numeric.');
      initBST();
    }
    
    renderData();
  });
});

// Initial Render
renderData();
