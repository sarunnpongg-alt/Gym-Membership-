let members =[
    {id: 1, name: 'pich', age: 20, gender: 'female'},
    {id: 2, name: 'thida', age: 21, gender: 'female'},
];

let editIndex = -1;

const tableBody = document.querySelector('#memberTable tbody');

function showMembers() {
    tableBody.innerHTML= '';

    for(let i =0; i< members.length; i++){
        const newRow = tableBody.insertRow();
        newRow.insertCell(0).textContent = members[i].id;
        newRow.insertCell(1).textContent = members[i].name;
        newRow.insertCell(2).textContent = members[i].age;
        newRow.insertCell(3).textContent = members[i].gender;
        const actionCell = newRow.insertCell(4);

        const editBtn = document.createElement('button');
        editbtn.textContent = '';
        editbtn.title = 'Edit';
        editbtn.addEventListener('click', function() {
            editMember(i);
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '🗑';
        deleteBtn.title = 'Delete';
        deleteBtn.addEventListener('click', function () {
            deleteMember(i);
        });

        actionCell.appendChild(editBtn);
        actionCell.appendChild(deleteBtn);
    }
}
document.getElementById('memberForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const id = document.getElementById('memberId').value;
    const name = document.getElementById('memberName').value;
    const age = document.getElementById('memberAge').value;
    const gender = document.getElementById('memberGender').value;

    members.push({ id: id, name: name, age: age, gender: gender });

    showMembers();
    document.getElementById('memberForm').reset();
    document.getElementById('memberId').focus();
});

function editMember(index) {
    document.getElementById('memberId').value = members[index].id;
    document.getElementById('memberName').value = members[index].name;
    document.getElementById('memberAge').value = members[index].age;
    document.getElementById('memberGender').value = members[index].gender;
    editIndex = index;

    document.getElementById('updateBtn').style.display = 'inline-block';
    document.getElementById('addBtn').style.display = 'none';
}
document.getElementById('updateBtn').addEventListener('click', function () {
    const id = document.getElementById('memberId').value;
    const name = document.getElementById('memberName').value;
    const age = document.getElementById('memberAge').value;
    const gender = document.getElementById('memberGender').value;

    if (id === '' || name === '' || age === '' || gender === '') {
        alert('Please fill in all the boxes');
        return;
    }

    members[editIndex].id = id;
    members[editIndex].name = name;
    members[editIndex].age = age;
    members[editIndex].gender = gender;
    editIndex = -1;

    showMembers();
    document.getElementById('memberForm').reset();
    document.getElementById('updatebtn').style.display = 'none';
    document.getElementById('addbtn').style.display = 'inline-block';
    function deleteMember(index) {
    members.splice(index, 1);
    showMembers();
}

showMembers();

});




        
    

