import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function LinearFunctionalAndDualSpace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本章では「双対（そうつい）空間（Dual Space）」という、少し抽象的ですが重要な概念について学びます。<br />
                これまでは「ベクトルを入力して、別のベクトルを出力する」ような線形写像を中心に考えてきました。
                ここで、「ベクトルを入力して、<strong>スカラー（単なる数）を出力する</strong>」ような特別な線形写像に注目します。これを<strong>線形汎関数（Linear Functional）</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形汎関数</h2>

            <p>
                「汎関数（はんかんすう）」という言葉は、ベクトル（多くの場合、関数などの無限次元の元）を入力として受け取ってスカラー値を返す写像のことを指します。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 （線形汎関数 / Linear Functional）">
                <p>
                    スカラー体 <InlineMath math="K" /> 上のベクトル空間 <InlineMath math="V" /> から、スカラー体自身 <InlineMath math="K" /> への線形写像 <InlineMath math="f: V \to K" /> を<b>線形汎関数</b>（または単に汎関数）と呼ぶ。
                    すなわち、任意の <InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in V" /> と <InlineMath math="c \in K" /> に対して次を満たす関数である。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><InlineMath math="f(\boldsymbol{x} + \boldsymbol{y}) = f(\boldsymbol{x}) + f(\boldsymbol{y})" /></li>
                    <li><InlineMath math="f(c\boldsymbol{x}) = c f(\boldsymbol{x})" /></li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 （内積による汎関数）">
                <p><InlineMath math="\boldsymbol{a}=(2,-1,3)" /> に対し <InlineMath math="f(\boldsymbol{x})=\boldsymbol{a}\cdot\boldsymbol{x}=2x_1-x_2+3x_3" /> は <InlineMath math="\mathbb{R}^3" /> 上の線形汎関数である。たとえば <InlineMath math="f(1,1,1)=2-1+3=4" /> であり、<InlineMath math="f" /> は和とスカラー倍と整合する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 （評価汎関数）">
                <p><InlineMath math="\mathbb{R}[x]_{\leq 2}" /> 上の <InlineMath math="\mathrm{ev}_2(p)=p(2)" /> は線形汎関数である。<InlineMath math="p=x^2+1" /> に対して <InlineMath math="\mathrm{ev}_2(p)=2^2+1=5" /> となり、<InlineMath math="(p+q)(2)=p(2)+q(2)" />、<InlineMath math="(cp)(2)=cp(2)" /> により線形性が確認できる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 （積分汎関数とトレース）">
                <p><InlineMath math="C[0,1]" /> 上の <InlineMath math="\displaystyle f\mapsto\int_0^1 f(x)\,dx" /> は積分の線形性により線形汎関数である。また <InlineMath math="M_n(\mathbb{R})" /> 上の <InlineMath math="A\mapsto\mathrm{tr}\,A=\sum a_{ii}" /> は、成分の和であるので和とスカラー倍に関して線形であり、線形汎関数である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-4 （線形でない例）">
                <p><InlineMath math="f(x)=|x|" /> は <InlineMath math="f(-1+1)=0" /> であるのに対し <InlineMath math="f(-1)+f(1)=2" /> であるから加法性を満たさず、線形汎関数でない。また <InlineMath math="f(x)=x+1" /> は <InlineMath math="f(0)=1\neq 0" /> であり、零ベクトルを保存しないので線形でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対空間</h2>

            <p>
                こうした「線形汎関数」そのものを要素として集めると、そこにも和や定数倍が自然に定義され、新たな「ベクトル空間」が出来上がります。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 （双対空間 / Dual Space）">
                <p>
                    ベクトル空間 <InlineMath math="V" /> 上のすべての線形汎関数を集めた集合を <InlineMath math="V" /> の<b>双対空間</b>と呼び、<InlineMath math="V^*" /> と表す。
                </p>
                <BlockMath math="V^* = \{ f \mid f: V \to K, \, f \text{ は線形汎関数} \}" />
                <p>
                    <InlineMath math="V^*" /> における和とスカラー倍は、関数としての自然な演算によって定義される。<br />
                    すなわち、<InlineMath math="f, g \in V^*" /> と <InlineMath math="c \in K" /> に対して、
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li><InlineMath math="(f + g)(\boldsymbol{x}) = f(\boldsymbol{x}) + g(\boldsymbol{x})" /></li>
                    <li><InlineMath math="(cf)(\boldsymbol{x}) = c \cdot f(\boldsymbol{x})" /></li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-5 （双対空間の元）">
                <p><InlineMath math="V=\mathbb{R}^2" /> の双対空間 <InlineMath math="V^*" /> では、<InlineMath math="f(x,y)=3x-y" />、<InlineMath math="g(x,y)=x+2y" /> はともに線形汎関数である。和は <InlineMath math="(f+g)(x,y)=4x+y" />、スカラー倍は <InlineMath math="(2f)(x,y)=6x-2y" /> であり、これらも再び線形汎関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                双対空間の元どうしには、和とスカラー倍が自然に定まります。その結果、双対空間そのものがベクトル空間になります。この事実を確かめておきましょう。
            </p>


            <ContentBox type="proposition" title="Proposition 4.1-1 （双対空間はベクトル空間をなす）">
                <p>
                    上記のように和とスカラー倍を定義した双対空間 <InlineMath math="V^*" /> は、それ自身がベクトル空間の公理を満たす（つまりベクトル空間である）。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                和とスカラー倍の定義に従って、ベクトル空間の公理を確認します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f,g\in V^*" /> とスカラー <InlineMath math="a,b,c" />、<InlineMath math="\boldsymbol{x},\boldsymbol{y}\in V" /> をとる。まず、<InlineMath math="f+g" /> と <InlineMath math="cf" /> が再び線形汎関数であることを示す。<InlineMath math="f,g" /> の線形性より</p>
                <BlockMath math="\begin{aligned} (f+g)(a\boldsymbol{x}+b\boldsymbol{y}) &= af(\boldsymbol{x})+bf(\boldsymbol{y}) \\ &\quad +ag(\boldsymbol{x})+bg(\boldsymbol{y}) \\ &= a(f+g)(\boldsymbol{x})+b(f+g)(\boldsymbol{y}) \end{aligned}" />
                <BlockMath math="\begin{aligned} (cf)(a\boldsymbol{x}+b\boldsymbol{y}) &= c(af(\boldsymbol{x})+bf(\boldsymbol{y})) \\ &= a(cf)(\boldsymbol{x})+b(cf)(\boldsymbol{y}) \end{aligned}" />
                <p className="mt-2">である。次に、すべての <InlineMath math="\boldsymbol{x}" /> に対して <InlineMath math="0" /> を返す関数 <InlineMath math="\boldsymbol{0}_{V^*}" /> は線形汎関数であり、<InlineMath math="f+\boldsymbol{0}_{V^*}=f" /> を満たすので零元である。また <InlineMath math="-f=(-1)f" /> は線形汎関数で、<InlineMath math="f+(-f)=\boldsymbol{0}_{V^*}" /> である。残りの公理（結合法則、交換法則、分配法則、スカラー乗法の結合法則、単位元の作用）は、関数の和とスカラー倍が各点 <InlineMath math="\boldsymbol{x}" /> での値 <InlineMath math="f(\boldsymbol{x})\in K" /> の和とスカラー倍で定義されており、<InlineMath math="K" /> の演算が同じ法則を満たすことから、各点ごとに従う。例えば <InlineMath math="((f+g)+h)(\boldsymbol{x})=(f(\boldsymbol{x})+g(\boldsymbol{x}))+h(\boldsymbol{x})=f(\boldsymbol{x})+(g(\boldsymbol{x})+h(\boldsymbol{x}))=(f+(g+h))(\boldsymbol{x})" /> である。したがって <InlineMath math="V^*" /> はベクトル空間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                双対空間での演算を、具体的な汎関数で計算してみます。
            </p>


            <ContentBox type="example" title="Example 4.1-6 （双対空間の演算）">
                <p><InlineMath math="(\mathbb{R}^2)^*" /> の元 <InlineMath math="f(x,y)=3x-y" />、<InlineMath math="g(x,y)=x+2y" /> に対し、<InlineMath math="(2f+g)(x,y)=2(3x-y)+(x+2y)=7x" /> となり、<InlineMath math="2f+g" /> は <InlineMath math="(x,y)\mapsto 7x" /> という線形汎関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="V = K^n" /> の場合には、線形汎関数をもっと具体的な形で書けます。
            </p>

            <ContentBox type="remark" title="線形汎関数は行ベクトルで表せる">
                <p>
                    <InlineMath math="f \in (K^n)^*" /> に対し、標準基底での値を <InlineMath math="a_i = f(\boldsymbol{e}_i)" /> とおくと、線形性から、すべての <InlineMath math="\boldsymbol{x} = (x_1, \dots, x_n)^T" /> に対して次が成り立ちます。
                </p>
                <BlockMath math="f(\boldsymbol{x}) = a_1 x_1 + \dots + a_n x_n = (a_1, \dots, a_n)\,\boldsymbol{x}" />
                <p>
                    つまり、<InlineMath math="K^n" /> 上の線形汎関数は、行ベクトルを左から掛ける写像にほかなりません。この意味で、<InlineMath math="(K^n)^*" /> は「行ベクトル全体」とみなせます。Example 4.1-6 の <InlineMath math="f(x,y) = 3x - y" /> は、行ベクトル <InlineMath math="(3, -1)" /> に対応します。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p className="leading-relaxed">
                この節で扱った「線形汎関数と双対空間の定義」の内容を、次にまとめます。続く §4.2 では「双対基底」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベクトル空間からスカラー値（実数や複素数）への線形写像を<strong>線形汎関数</strong>と呼ぶ（Definition 4.1-1）。</li>
                    <li>線形汎関数「全体」を集めてできた新たな空間を、元の空間の<strong>双対空間</strong> <InlineMath math="V^*" /> と呼ぶ（Definition 4.1-2）。</li>
                    <li>双対空間自身もまた、関数の和とスカラー倍によって立派なベクトル空間となる（Proposition 4.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
