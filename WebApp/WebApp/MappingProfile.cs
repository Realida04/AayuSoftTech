using AutoMapper;
using WebApp.DTO.PageDTO;
using WebApp.Models;


namespace WebApp
{
   
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<Page, PageCreateDTO>();

            CreateMap<Page, pageReadDTO>();      

            CreateMap<PageUpdateDTO, Page>();

            CreateMap<PageCreateDTO, Page>()
                .ForMember(dest => dest.PageId, opt => opt.Ignore());
        }
    }
}
