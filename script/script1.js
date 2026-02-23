let thrivingList = [];
let strugglingList = [];
let currentStatus = 'all-btn';

let total = document.getElementById('TotalCount');
let availableJobsCount = document.getElementById('AvailableJobsCount');
let thrive = document.getElementById('ThriveCount');
let struggle = document.getElementById('struggleCount');


let allBtn = document.getElementById('all-btn');
let thriveBtn = document.getElementById('Thriving-btn');
let struggleBtn = document.getElementById('Struggling-btn');

const allCard = document.getElementById('allCard');
const mainCon = document.querySelector('main');
const filterSection = document.getElementById('filter-section');


function calculateCount(){
    const count = allCard.querySelectorAll('.job-card').length;
    total.innerText = count;
    if(availableJobsCount) availableJobsCount.innerText = count + ' Jobs';
    thrive.innerText = thrivingList.length;
    struggle.innerText = strugglingList.length;
}
calculateCount();

// Initialize button states on page load
allBtn.classList.add('bg-[#3B82F6]','text-white');
allBtn.classList.remove('bg-white','text-black');


//btn gula k dorlam(+ amra ekan teke filter kore btn use kore akta div er jns onotai show kortechi)
function toggleStyle(id){
    //adding white bg for all
    allBtn.classList.remove('bg-[#3B82F6]','text-white')
    thriveBtn.classList.remove('bg-[#3B82F6]','text-white')
    struggleBtn.classList.remove('bg-[#3B82F6]','text-white')

    //if any btn blue remove
    allBtn.classList.add('bg-white','text-black')
    thriveBtn.classList.add('bg-white','text-black')
    struggleBtn.classList.add('bg-white','text-black')

    const selected = document.getElementById(id)
    currentStatus = id;

    //add blue bg for current btn
    selected.classList.remove('bg-white','text-black')
    selected.classList.add('bg-[#3B82F6]','text-white')

    //condition j kunta kokon kaj korbe eita hide kora add kora
    if(id == 'Thriving-btn'){
        allCard.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderThriving();
    }
    else if(id == 'all-btn'){
        allCard.classList.remove('hidden');
        filterSection.classList.add('hidden');
    }
    else if(id == 'Struggling-btn'){
        allCard.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderStruggle();
    }
}

//main work
mainCon.addEventListener('click',function(event){
   if(event.target.classList.contains('th-btn')){
     const parentNode = event.target.parentNode.parentNode;

    const plantName = parentNode.querySelector('.plant-name').innerText;
    const latinName = parentNode.querySelector('.latin-name').innerText;
    const light = parentNode.querySelector('.light').innerText;
    const water = parentNode.querySelector('.water').innerText;
    const status = parentNode.querySelector('.status button').innerText;
    const notes = parentNode.querySelector('.notes').innerText;
    
    parentNode.querySelector('.status button').innerText = 'Interview'
    const cardInAll = Array.from(allCard.querySelectorAll('.job-card')).find(c => c.querySelector('.plant-name')?.innerText === plantName);
    if(cardInAll && cardInAll.querySelector('.status button')) cardInAll.querySelector('.status button').innerText = 'Interview'

    const carInfo={
        plantName,
        latinName,
        light,
        water,
        status:'Interview',
        notes
    }
    const planExist = thrivingList.find(item=> item.plantName == carInfo.plantName);
    if(!planExist){
        thrivingList.push(carInfo);
    }
    strugglingList = strugglingList.filter(item=> item.plantName !== carInfo.plantName);

    calculateCount();
    
    // Re-render based on current view
    if(currentStatus == 'Thriving-btn'){
        renderThriving();
    }
    else if(currentStatus == 'Struggling-btn'){
        renderStruggle();
    }
   }


   else if(event.target.classList.contains('st-btn')){
     const parentNode = event.target.parentNode.parentNode;

    const plantName = parentNode.querySelector('.plant-name').innerText;
    const latinName = parentNode.querySelector('.latin-name').innerText;
    const light = parentNode.querySelector('.light').innerText;
    const water = parentNode.querySelector('.water').innerText;
    const status = parentNode.querySelector('.status button').innerText;
    const notes = parentNode.querySelector('.notes').innerText;
    
    parentNode.querySelector('.status button').innerText = 'Rejected'
    const cardInAll = Array.from(allCard.querySelectorAll('.job-card')).find(c => c.querySelector('.plant-name')?.innerText === plantName);
    if(cardInAll && cardInAll.querySelector('.status button')) cardInAll.querySelector('.status button').innerText = 'Rejected'

    const carInfo={
        plantName,
        latinName,
        light,
        water,
        status:'Rejected',
        notes
    }
    const planExist = strugglingList.find(item=> item.plantName == carInfo.plantName);
    if(!planExist){
        strugglingList.push(carInfo);
    }
    thrivingList = thrivingList.filter(item=> item.plantName !== carInfo.plantName);
    
    calculateCount();
    
    //Re-render based on current view
    if(currentStatus == 'Thriving-btn'){
        renderThriving();
    }
    else if(currentStatus == 'Struggling-btn'){
        renderStruggle();
    }
   }

   else if(event.target.closest('.dlt-btn')){
     const deleteBtn = event.target.closest('.dlt-btn');
     const parentNode = deleteBtn.parentNode.parentNode;
     const plantName = parentNode.querySelector('.plant-name').innerText;
     
     //Remove from all lists
     thrivingList = thrivingList.filter(item=> item.plantName !== plantName);
     strugglingList = strugglingList.filter(item=> item.plantName !== plantName);
     
     //Remove from DOM (both filter view and allCard)
     parentNode.remove();
     const cardInAll = Array.from(allCard.querySelectorAll('.job-card')).find(card => card.querySelector('.plant-name')?.innerText === plantName);
     if(cardInAll) cardInAll.remove();
     
     calculateCount();
     
     //Re-render if in filter view
     if(currentStatus == 'Thriving-btn'){
        renderThriving();
     }
     else if(currentStatus == 'Struggling-btn'){
         renderStruggle();
     }
     //If 'all-btn', check if all cards are deleted
     else if(currentStatus == 'all-btn'){
         if(allCard.children.length === 0){
             showNoJobsMessage(allCard);
         }
     }
   }
   
})
//add no jobs message
function showNoJobsMessage(container){
    container.innerHTML = `
    <div class="text-center py-12 mt-6 bg-white rounded-lg shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]">
    <img src="/image/blank.png" class="w-[100px] h-[100px] mx-auto" alt="">
    <p class="text-2xl font-semibold text-gray-700 mb-2">No jobs available</p>
    <p class="text-gray-500">Check back soon for new job opportunities</p>
    </div>
    `;
}

//html convert korar jonno function
function renderThriving(){
    filterSection.innerHTML ='';

    if(thrivingList.length === 0){
        showNoJobsMessage(filterSection);
        return;
    }

    for(let thrive of thrivingList){
        console.log(thrive);
        
        let div = document.createElement('div');
        div.className ='job-card flex justify-between p-5 mt-6 bg-white rounded-lg shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]';
        div.innerHTML =`
        <div class="space-y-4">
                    <div class="">
                        <p class="plant-name text-[#002C5C] font-semibold text-[18px]">${thrive.plantName}</p>
                        <p class="latin-name text-[#002C5C] text-[16px]">${thrive.latinName}</p>
                    </div>

                    <div class="flex gap-1">
                        <p class="light text-[#002C5C] text-[14px]">${thrive.light}</p>
                        <p class="water text-[#002C5C] text-[14px]">${thrive.water}</p>
                    </div>
                    <div class="status whitespace-nowrap mb-10">
                        <button class=" btn btn-outline btn-success bg-[#EEF4FF] rounded-lg px-3 py-2 inline-block text-[#002C5C] font-medium border-none">${thrive.status}</button>
                    </div>
                    <p class="notes text-[#002C5C] text-[14px]">${thrive.notes}</p>

                    <div class="">
                        <button class="th-btn btn btn-outline btn-success">Interview</button>
                        <button class="st-btn btn btn-outline btn-error">Rejected</button>
                    </div>
                </div>

                <div class="">
                    <button class="dlt-btn btn btn-primary bg-white border-none"><i class="fa-solid fa-delete-left" style="color: #64748b;"></i></button>
                </div>
        `
        filterSection.appendChild(div);
    }
}

function renderStruggle(){
    filterSection.innerHTML ='';

    if(strugglingList.length === 0){
        showNoJobsMessage(filterSection);
        return;
    }

    for(let Struggle of strugglingList){
        console.log(Struggle);
        
        let div = document.createElement('div');
        div.className ='job-card flex justify-between p-5 mt-6 bg-white rounded-lg shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]';
        div.innerHTML =`
        <div class="space-y-4">
                    <div class="">
                        <p class="plant-name text-[#002C5C] font-semibold text-[18px]">${Struggle.plantName}</p>
                        <p class="latin-name text-[#002C5C] text-[16px]">${Struggle.latinName}</p>
                    </div>

                    <div class="flex gap-1">
                        <p class="light text-[#002C5C] text-[14px]">${Struggle.light}</p>
                        <p class="water text-[#002C5C] text-[14px]">${Struggle.water}</p>
                    </div>
                    <div class="status whitespace-nowrap mb-10">
                        <button class=" btn btn-outline btn-success bg-[#EEF4FF] rounded-lg px-3 py-2 inline-block text-[#002C5C] font-medium border-none">${Struggle.status}</button>
                    </div>
                    <p class="notes text-[#002C5C] text-[14px]">${Struggle.notes}</p>

                    <div class="">
                        <button class="th-btn btn btn-outline btn-success">Interview</button>
                        <button class="st-btn btn btn-outline btn-error">Rejected</button>
                    </div>
                </div>

                <div class="">
                    <button class="dlt-btn btn btn-primary bg-white border-none"><i class="fa-solid fa-delete-left" style="color: #64748b;"></i></button>
                </div>
        `
        filterSection.appendChild(div);
    }
}