import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function QuadraticFormsDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 11 で学んだ「実対称行列の固有値はすべて実数であり、直交行列によって対角化可能である（スペクトル定理）」という事実は、線形代数学の応用において最も強力な武器の一つとなります。<br />
                本章では、その最大の応用先である<strong>二次形式（Quadratic Forms）</strong>の理論と、それがどのように「標準化（視点の最適化）」されるのかを学んでいきます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次形式の定義</h2>

            <p>
                「二次形式」とは、その名の通り「すべての項の次数がちょうど <InlineMath math="2" /> である多項式」のことです。
            </p>

            <ContentBox type="definition" title="Definition 12.1-1 （二次形式）">
                <p>
                    <InlineMath math="n" /> 個の変数 <InlineMath math="x_1, x_2, \dots, x_n" /> を持つ多項式 <InlineMath math="q(x_1, \dots, x_n)" /> が、すべての項において「変数の次数の和が <InlineMath math="2" /> になる」とき、これを<b>二次形式（Quadratic Form）</b>と呼ぶ。
                </p>
                <p>
                    具体的には、次のような形で表される同次多項式を指す。
                </p>
                <BlockMath math="q(x_1, \dots, x_n) = \sum_{i=1}^n \sum_{j=1}^n c_{ij} x_i x_j" />
            </ContentBox>

            <ContentBox type="example" title="Example 12.1-1 （二次形式の例）">
                <p><InlineMath math="q(x,y)=3x^2-5xy+2y^2" /> は、項 <InlineMath math="3x^2" />、<InlineMath math="-5xy" />、<InlineMath math="2y^2" /> のいずれも変数の次数の和が <InlineMath math="2" /> であるから二次形式である。同様に、3変数の <InlineMath math="q(x,y,z)=x^2+y^2-z^2+4xy-2yz" /> も、各項 <InlineMath math="x^2,\ y^2,\ -z^2,\ 4xy,\ -2yz" /> の次数がすべて <InlineMath math="2" /> であるので二次形式である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.1-2 （二次形式でない例）">
                <p><InlineMath math="q(x,y)=x^2+y+1" /> は、項 <InlineMath math="y" /> の次数が <InlineMath math="1" />、項 <InlineMath math="1" /> の次数が <InlineMath math="0" /> であり、次数が <InlineMath math="2" /> でない項を含むので二次形式ではない。<InlineMath math="x^2+x" /> も項 <InlineMath math="x" /> の次数が <InlineMath math="1" /> であるから二次形式ではない。一方、<InlineMath math="x^2+3xy" /> のようにすべての項の次数が <InlineMath math="2" /> であれば、係数が一部 <InlineMath math="0" /> であっても二次形式である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列表現</h2>

            <p>
                二次形式は、単なる多項式として扱うよりも、<strong>行列とベクトルを用いた「内積の形」</strong>として表現することで、その構造を捉えることができます。<br />
                そして、その際に登場するのが<strong>「対称行列」</strong>です。
            </p>

            <ContentBox type="proposition" title="Proposition 12.1-1 （任意の二次形式は対称行列で表現できる）">
                <p>
                    任意の二次形式 <InlineMath math="q(\boldsymbol{x}) = q(x_1, \dots, x_n)" /> は、ある <InlineMath math="n \times n" /> の<strong>実対称行列 <InlineMath math="A" /></strong> を用いて、次のようなベクトルと行列の積（または内積）として表すことができる。
                </p>
                <BlockMath math="q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x} = \langle \boldsymbol{x}, A\boldsymbol{x} \rangle" />
                <p>
                    ここで、<InlineMath math="\boldsymbol{x} = (x_1, \dots, x_n)^T" /> は変数を並べた列ベクトルである。<br />
                    また、行列 <InlineMath math="A = (a_{ij})" /> の各成分は、多項式の係数 <InlineMath math="c_{ij}" /> から次のように決定される。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>対角成分（<InlineMath math="i = j" />）： <InlineMath math="a_{ii} = c_{ii}" /> （<InlineMath math="x_i^2" /> の係数にそのまま対応）</li>
                    <li>非対角成分（<InlineMath math="i \neq j" />）： <InlineMath math="a_{ij} = a_{ji} = \frac{1}{2} c_{ij}" /> （<InlineMath math="x_i x_j" /> の係数を半分ずつに分ける）</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">
                二次形式を表す行列は、対称行列にとれます。まず存在を示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    実際に <InlineMath math="\boldsymbol{x}^T A \boldsymbol{x}" /> を展開して、元の多項式になることを確認する。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li>
                        <InlineMath math="\boldsymbol{x} = (x_1, \dots, x_n)^T" />、<InlineMath math="A = (a_{ij})" /> に対して <InlineMath math="\boldsymbol{x}^T A \boldsymbol{x}" /> を計算する。
                        <BlockMath math="\begin{aligned} \boldsymbol{x}^T A \boldsymbol{x} &= \sum_{i=1}^n x_i \left( \sum_{j=1}^n a_{ij} x_j \right) \\ &= \sum_{i=1}^n \sum_{j=1}^n a_{ij} x_i x_j \end{aligned}" />
                    </li>
                    <li>
                        ここで、<InlineMath math="A" /> は対称行列（<InlineMath math="a_{ij} = a_{ji}" />）であるとする。上の式を対角成分（<InlineMath math="i=j" />）と非対角成分（<InlineMath math="i \neq j" />）に分ける。
                        <BlockMath math="\begin{aligned} \sum_{i=1}^n \sum_{j=1}^n a_{ij} x_i x_j &= \sum_{i=1}^n a_{ii} x_i^2 \\ &\quad + \sum_{i \neq j} a_{ij} x_i x_j \end{aligned}" />
                    </li>
                    <li>
                        非対角成分の和において、<InlineMath math="i < j" /> の項と <InlineMath math="i > j" /> の項をまとめる。<InlineMath math="x_i x_j = x_j x_i" /> であり、<InlineMath math="a_{ij} = a_{ji}" /> であるため、同じ係数が2つ現れる。
                        <BlockMath math="\begin{aligned} &\sum_{i=1}^n a_{ii} x_i^2 + \sum_{i \neq j} a_{ij} x_i x_j \\ &= \sum_{i=1}^n a_{ii} x_i^2 + \sum_{i < j} (a_{ij} + a_{ji}) x_i x_j \\ &= \sum_{i=1}^n a_{ii} x_i^2 + \sum_{i < j} 2a_{ij} x_i x_j \end{aligned}" />
                    </li>
                    <li>
                        これが元の二次形式の係数 <InlineMath math="c_{ii} x_i^2 + c_{ij} x_i x_j" /> （ただし <InlineMath math="i < j" />）と一致すればよい。<br />
                        したがって、<InlineMath math="a_{ii} = c_{ii}" /> とし、<InlineMath math="2a_{ij} = c_{ij} \implies a_{ij} = \frac{1}{2} c_{ij}" /> とすれば、元の二次形式を完全に対称行列 <InlineMath math="A" /> によって表現できたことになる。

                    </li>
                </ol>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な二次形式を、行列で表してみましょう。
            </p>


            <ContentBox type="example" title="Example 12.1-3 （2変数の行列表現）">
                <p><InlineMath math="q(x,y)=3x^2-10xy+7y^2" /> を行列で表す。対角成分は <InlineMath math="x^2,\ y^2" /> の係数であるから <InlineMath math="a_{11}=3" />、<InlineMath math="a_{22}=7" /> である。非対角成分は <InlineMath math="xy" /> の係数 <InlineMath math="-10" /> の半分であるから <InlineMath math="a_{12}=a_{21}=-5" /> である。したがって</p>
                <BlockMath math="A=\begin{pmatrix}3&-5\\-5&7\end{pmatrix}" />
                <p className="mt-2">であり、<InlineMath math="\boldsymbol{x}^TA\boldsymbol{x}=3x^2-5xy-5yx+7y^2=3x^2-10xy+7y^2" /> と元の式に一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.1-4 （3変数の行列表現）">
                <p><InlineMath math="q(x,y,z)=x^2+y^2-z^2+4xy-2yz" /> について、対角成分は <InlineMath math="1,\ 1,\ -1" /> であり、<InlineMath math="xy" /> の係数 <InlineMath math="4" /> の半分から <InlineMath math="a_{12}=a_{21}=2" />、<InlineMath math="yz" /> の係数 <InlineMath math="-2" /> の半分から <InlineMath math="a_{23}=a_{32}=-1" />、<InlineMath math="xz" /> の項は存在しないので <InlineMath math="a_{13}=a_{31}=0" /> である。よって</p>
                <BlockMath math="A=\begin{pmatrix}1&2&0\\2&1&-1\\0&-1&-1\end{pmatrix}" />
                <p className="mt-2">となる。確認のため展開すると、<InlineMath math="\boldsymbol{x}^TA\boldsymbol{x}=x^2+y^2-z^2+2\cdot 2xy+2\cdot(-1)yz+2\cdot 0\cdot xz=x^2+y^2-z^2+4xy-2yz" /> となり、元の二次形式に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                対称行列による表現は、1通りに定まります。
            </p>


            <ContentBox type="proposition" title="Proposition 12.1-2 （対称行列表現の一意性）">
                <p><InlineMath math="n\times n" /> 実対称行列 <InlineMath math="A,B" /> が、すべての <InlineMath math="\boldsymbol{x}\in\mathbb{R}^n" /> に対して <InlineMath math="\boldsymbol{x}^TA\boldsymbol{x}=\boldsymbol{x}^TB\boldsymbol{x}" /> を満たすならば <InlineMath math="A=B" /> である。したがって、二次形式を表す対称行列はただ一つに定まる。また、対称とは限らない任意の実正方行列 <InlineMath math="A" /> に対して、</p>
                <BlockMath math="\boldsymbol{x}^TA\boldsymbol{x}=\boldsymbol{x}^T\dfrac{A+A^T}{2}\boldsymbol{x}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\boldsymbol{x}^TC\boldsymbol{x}" /> がつねに 0 になる対称行列 <InlineMath math="C" /> は零行列に限ることを使って示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C=A-B" /> とおくと、<InlineMath math="C" /> は対称行列であり、すべての <InlineMath math="\boldsymbol{x}" /> に対して <InlineMath math="\boldsymbol{x}^TC\boldsymbol{x}=0" /> である。標準基底ベクトル <InlineMath math="\boldsymbol{e}_i" /> を代入すると <InlineMath math="\boldsymbol{e}_i^TC\boldsymbol{e}_i=c_{ii}=0" /> を得る。次に <InlineMath math="i\neq j" /> に対して <InlineMath math="\boldsymbol{x}=\boldsymbol{e}_i+\boldsymbol{e}_j" /> を代入すると、<InlineMath math="0=c_{ii}+c_{ij}+c_{ji}+c_{jj}=2c_{ij}" /> となるので <InlineMath math="c_{ij}=0" /> である。よって <InlineMath math="C=O" />、すなわち <InlineMath math="A=B" /> である。</p>
                <p className="mt-2">後半について、<InlineMath math="\boldsymbol{x}^TA\boldsymbol{x}" /> はスカラーであるから転置をとっても変わらず、<InlineMath math="\boldsymbol{x}^TA\boldsymbol{x}=(\boldsymbol{x}^TA\boldsymbol{x})^T=\boldsymbol{x}^TA^T\boldsymbol{x}" /> である。両辺を平均して <InlineMath math="\boldsymbol{x}^TA\boldsymbol{x}=\boldsymbol{x}^T\dfrac{A+A^T}{2}\boldsymbol{x}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                一意性の条件に「対称」が必要であることを、例で確認しましょう。
            </p>


            <ContentBox type="example" title="Example 12.1-5 （非対称行列による同じ二次形式）">
                <p><InlineMath math="B=\begin{pmatrix}1&4\\0&2\end{pmatrix}" /> に対して <InlineMath math="\boldsymbol{x}^TB\boldsymbol{x}=x^2+4xy+2y^2" /> である。一方、<InlineMath math="\dfrac{B+B^T}{2}=\begin{pmatrix}1&2\\2&2\end{pmatrix}" /> の二次形式は <InlineMath math="x^2+2\cdot 2xy+2y^2=x^2+4xy+2y^2" /> となり一致する。Proposition 12.1-2 により、この二次形式を表す対称行列は <InlineMath math="\begin{pmatrix}1&2\\2&2\end{pmatrix}" /> のみである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、二次形式が現れる場面を補足します。
            </p>



            <ContentBox type="remark" title="二次形式が現れる場面">
                <p>二次形式は、多変数の関数を2次の項まで近似したときの主要部として自然に現れます。たとえば関数の極値の判定では、2階偏導関数を並べたヘッセ行列が定める二次形式の符号が決め手になります。また、データの分散や力学系のエネルギーも二次形式で表されます。対称行列で表せるという事実のおかげで、Chapter 11 のスペクトル定理をこれらの問題に直接適用できるようになります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「二次形式と行列表現」の内容を、次にまとめます。続く §12.2 では「定値性の分類」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§12.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>二次形式</strong>とは、すべての項の次数が2である多項式のことである（Definition 12.1-1）。</li>
                    <li>いかなる二次形式も、ベクトルと<strong>対称行列</strong>を用いた <InlineMath math="\boldsymbol{x}^T A \boldsymbol{x}" /> の形に表すことができる（Proposition 12.1-1）。</li>
                    <li>この「対称行列で書ける」という事実が、Chapter 11の「スペクトル定理（対称行列は直交対角化可能）」を二次形式の分析に直接適用できる橋渡しとなる。</li>
                    <li>二次形式を表す対称行列はただ一つに定まり、対称とは限らない行列 <InlineMath math="A" /> による <InlineMath math="\boldsymbol{x}^TA\boldsymbol{x}" /> は <InlineMath math="(A+A^T)/2" /> による表現に置き換えられる（Proposition 12.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
