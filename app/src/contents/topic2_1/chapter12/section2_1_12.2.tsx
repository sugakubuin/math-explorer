import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig12_2_1 } from '../figures/Figures';

export default function QuadraticFormsDefiniteness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                二次形式 <InlineMath math="q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}" /> は、多変数関数としての「形（曲面）」を決定します。<br />
                最も重要な基本性質は、原点以外のすべての点で関数値が正になる「お椀型（下に凸）」なのか、それとも負になる「山型（上に凸）」なのか、あるいは方向によって正負が変わる「鞍（サドル）型」なのかという分類です。<br />
                これを<strong>「定値性（Definiteness）」</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定値性の分類</h2>

            <p className="leading-relaxed">
                二次形式 <InlineMath math="q" /> の値の符号は、原点以外のどの点でも正になるのか、負になるのか、あるいは点によって異なるのかによって、曲面の形が決まります。この違いを分類する言葉を定義します。
            </p>

            <ContentBox type="definition" title="Definition 12.2-1 （正定値・半正定値・負定値・不定）">
                <p>
                    <InlineMath math="n" /> 変数の二次形式 <InlineMath math="q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}" /> およびその対称行列 <InlineMath math="A" /> について、任意の非零ベクトル <InlineMath math="\boldsymbol{x} \neq \boldsymbol{0}" /> に対してとる値の符号により、次のように分類する。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-3">
                    <li>
                        <b>正定値（Positive Definite）：</b><br />
                        常に <InlineMath math="q(\boldsymbol{x}) > 0" /> となる。<br />
                        （関数としては原点で唯一の最小値をとる「お椀型」。）
                    </li>
                    <li>
                        <b>半正定値（Positive Semi-definite）：</b><br />
                        常に <InlineMath math="q(\boldsymbol{x}) \geq 0" /> となる（<InlineMath math="0" /> になる方向が存在してもよい）。<br />
                        （関数としてはU字の「雨どい型」や、平らな谷底を持つ形。）
                    </li>
                    <li>
                        <b>負定値（Negative Definite）：</b><br />
                        常に <InlineMath math="q(\boldsymbol{x}) < 0" /> となる。<br />
                        （関数としては原点で唯一の最大値をとる「山型」。）
                    </li>
                    <li>
                        <b>半負定値（Negative Semi-definite）：</b><br />
                        常に <InlineMath math="q(\boldsymbol{x}) \leq 0" /> となる。
                    </li>
                    <li>
                        <b>不定（Indefinite）：</b><br />
                        <InlineMath math="q(\boldsymbol{x}) > 0" /> となる <InlineMath math="\boldsymbol{x}" /> と、<InlineMath math="q(\boldsymbol{x}) < 0" /> となる <InlineMath math="\boldsymbol{x}" /> の両方が存在する。<br />
                        （関数としては、ある方向から見ると谷、別の方向から見ると峠になる「サドル（馬の鞍）型」。）
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 12.2-1 （正定値・負定値の例）">
                <p><InlineMath math="q(x,y)=x^2+y^2" /> は <InlineMath math="(x,y)\neq(0,0)" /> のとき <InlineMath math="x^2+y^2>0" /> であるから正定値である。<InlineMath math="q(x,y)=-x^2-2y^2" /> は <InlineMath math="(x,y)\neq(0,0)" /> のとき <InlineMath math="-(x^2+2y^2)<0" /> であるから負定値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.2-2 （半正定値・不定の例）">
                <p><InlineMath math="q(x,y)=x^2" /> は常に <InlineMath math="q\geq 0" /> であるが、<InlineMath math="(x,y)=(0,1)\neq(0,0)" /> で <InlineMath math="q=0" /> となるので、正定値ではなく半正定値である。<InlineMath math="q(x,y)=x^2-y^2" /> は <InlineMath math="q(1,0)=1>0" />、<InlineMath math="q(0,1)=-1<0" /> と正負の両方の値をとるので不定である。</p>
            </ContentBox>

            <Figure label="Figure 12.2-1" caption={<>二次形式 <InlineMath math="x^2+y^2" />、<InlineMath math="x^2-y^2" />、<InlineMath math="x^2" /> の等高線。正定値のとき円、不定値のとき双曲線、半正定値のとき平行な直線になる。</>}>
                <Fig12_2_1 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固有値による判定</h2>

            <p>
                与えられた行列が正定値かどうかを、すべての <InlineMath math="\boldsymbol{x}" /> に対して調べるわけにはいきません。<br />
                実は、強力な判定法が2つ存在します。一つは「固有値」による方法、もう一つは「行列式」による方法（シルベスターの判定基準）です。
            </p>

            <ContentBox type="theorem" title="Theorem 12.2-1 （固有値による定値性判定）">
                <p>
                    実対称行列 <InlineMath math="A" /> の固有値を <InlineMath math="\lambda_1, \lambda_2, \dots, \lambda_n" /> とするとき、
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="A" /> が正定値 <InlineMath math="\iff" /> <strong>すべての固有値が正</strong>（<InlineMath math="\lambda_i > 0" />）</li>
                    <li><InlineMath math="A" /> が半正定値 <InlineMath math="\iff" /> すべての固有値が非負（<InlineMath math="\lambda_i \geq 0" />）</li>
                    <li><InlineMath math="A" /> が負定値 <InlineMath math="\iff" /> すべての固有値が負（<InlineMath math="\lambda_i < 0" />）</li>
                    <li><InlineMath math="A" /> が不定 <InlineMath math="\iff" /> 正の固有値と負の固有値が混在している</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 12.2-1 は、スペクトル定理によって二次形式を標準形に直し、係数の符号を調べることで示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> は実対称行列であるから、スペクトル定理（Theorem 11.3-1）により <InlineMath math="A=Q\Lambda Q^T" />（<InlineMath math="Q" /> は直交行列、<InlineMath math="\Lambda=\mathrm{diag}(\lambda_1,\dots,\lambda_n)" />）と書ける。<InlineMath math="\boldsymbol{y}=Q^T\boldsymbol{x}" /> とおくと、<InlineMath math="Q" /> は正則であるから <InlineMath math="\boldsymbol{x}\neq\boldsymbol{0}" /> と <InlineMath math="\boldsymbol{y}\neq\boldsymbol{0}" /> は同値であり、</p>
                <BlockMath math="q(\boldsymbol{x})=\boldsymbol{x}^TQ\Lambda Q^T\boldsymbol{x}=\boldsymbol{y}^T\Lambda\boldsymbol{y}=\lambda_1y_1^2+\dots+\lambda_ny_n^2" />
                <p className="mt-2">となる。</p>
                <p className="mt-2">すべての <InlineMath math="\lambda_i>0" /> ならば、<InlineMath math="\boldsymbol{y}\neq\boldsymbol{0}" /> のとき少なくとも一つの <InlineMath math="y_i\neq 0" /> であるから <InlineMath math="q>0" /> である。逆に <InlineMath math="q" /> が正定値ならば、<InlineMath math="\boldsymbol{y}=\boldsymbol{e}_i" />（<InlineMath math="\boldsymbol{x}=Q\boldsymbol{e}_i\neq\boldsymbol{0}" />）を代入して <InlineMath math="\lambda_i=q(Q\boldsymbol{e}_i)>0" /> を得る。半正定値の場合も、不等号を <InlineMath math="\geq" /> に替えて同様に示される。負定値は <InlineMath math="-A" /> に対する正定値の結果から従う。</p>
                <p className="mt-2">最後に不定の場合を示す。<InlineMath math="q" /> が正の値をとる <InlineMath math="\iff" /> ある <InlineMath math="\lambda_i>0" /> が存在する。実際、すべての <InlineMath math="\lambda_i\leq 0" /> なら <InlineMath math="q\leq 0" /> であり、<InlineMath math="\lambda_i>0" /> なら <InlineMath math="\boldsymbol{y}=\boldsymbol{e}_i" /> で <InlineMath math="q>0" /> となる。同様に <InlineMath math="q" /> が負の値をとる <InlineMath math="\iff" /> ある <InlineMath math="\lambda_j<0" /> が存在する。よって <InlineMath math="q" /> が正負の両方の値をとることは、正の固有値と負の固有値の両方が存在することと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                固有値の符号から、定値性を判定してみましょう。
            </p>


            <ContentBox type="example" title="Example 12.2-3 （固有値による正定値の判定）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> の特性方程式は <InlineMath math="(2-\lambda)^2-1=\lambda^2-4\lambda+3=(\lambda-1)(\lambda-3)=0" /> であるから、固有値は <InlineMath math="1,\ 3" /> である。ともに正であるので、Theorem 12.2-1 により <InlineMath math="A" /> は正定値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.2-4 （固有値による不定の判定）">
                <p><InlineMath math="A=\begin{pmatrix}1&2\\2&1\end{pmatrix}" /> の特性方程式は <InlineMath math="(1-\lambda)^2-4=\lambda^2-2\lambda-3=(\lambda-3)(\lambda+1)=0" /> であり、固有値は <InlineMath math="3,\ -1" /> で符号が異なるから不定である。実際、<InlineMath math="q(1,1)=1+4+1=6>0" />、<InlineMath math="q(1,-1)=1-4+1=-2<0" /> と正負の値をとる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">シルベスターの判定法</h2>

            <p>
                固有値を計算するのは面倒な場合があります。そこで、行列の一部を取り出した小行列式（これを<strong>首座小行列式</strong>（しゅざしょうぎょうれつしき）と呼びます）を計算するだけで正定値判定ができる、極めて実用的で有名な定理があります。
            </p>

            <ContentBox type="theorem" title="Theorem 12.2-2 （シルベスターの判定法：Sylvester's criterion）">
                <p>
                    <InlineMath math="n \times n" /> の実対称行列 <InlineMath math="A" /> に対して、左上から順に取り出していった <InlineMath math="k \times k" /> の部分行列（第 <InlineMath math="k" /> 次首座小行列）の行列式を <InlineMath math="D_k" /> とする。<br />
                    （つまり <InlineMath math="D_1 = a_{11}" />、<InlineMath math="D_2 = \det \begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix}" />、……、<InlineMath math="D_n = \det A" />）
                </p>
                <BlockMath math="\begin{aligned} &A が正定値である \\ &\iff D_1 > 0 \text{ かつ } D_2 > 0 \text{ かつ } \cdots \text{ かつ } D_n > 0 \end{aligned}" />
                <p>
                    すなわち、<strong>「すべての首座小行列式が正」</strong>であれば、その行列（二次形式）は正定値である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                シルベスターの判定法は、首座小行列式の符号だけで正定値かどうかを決められるという、実用上きわめて便利な結果です。必要性と十分性に分けて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>必要性を示す。<InlineMath math="A" /> が正定値であるとし、<InlineMath math="1\leq k\leq n" /> を固定する。<InlineMath math="A" /> の左上 <InlineMath math="k\times k" /> 部分行列を <InlineMath math="A_k" /> とする。<InlineMath math="\boldsymbol{z}\in\mathbb{R}^k" /> が <InlineMath math="\boldsymbol{z}\neq\boldsymbol{0}" /> のとき、<InlineMath math="\boldsymbol{x}=(\boldsymbol{z},0,\dots,0)^T\neq\boldsymbol{0}" /> に対して <InlineMath math="\boldsymbol{z}^TA_k\boldsymbol{z}=\boldsymbol{x}^TA\boldsymbol{x}>0" /> であるから、<InlineMath math="A_k" /> は正定値な実対称行列である。Theorem 12.2-1 により <InlineMath math="A_k" /> の固有値はすべて正であり、行列式は固有値の積であるから <InlineMath math="D_k=\det A_k>0" /> である。</p>
                <p className="mt-2">十分性を <InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n=1" /> のときは <InlineMath math="D_1=a_{11}>0" /> から <InlineMath math="a_{11}x^2>0" />（<InlineMath math="x\neq 0" />）である。<InlineMath math="n\geq 2" /> とし、すべての <InlineMath math="D_k>0" /> とする。<InlineMath math="A=\begin{pmatrix}A'&\boldsymbol{b}\\\boldsymbol{b}^T&c\end{pmatrix}" />（<InlineMath math="A'" /> は左上の <InlineMath math="(n-1)\times(n-1)" /> 部分行列）と書く。<InlineMath math="A'" /> の首座小行列式は <InlineMath math="D_1,\dots,D_{n-1}" /> であり、すべて正であるから、帰納法の仮定により <InlineMath math="A'" /> は正定値であり、特に正則である。</p>
                <p className="mt-2">そこで <InlineMath math="L=\begin{pmatrix}I&\boldsymbol{0}\\-\boldsymbol{b}^TA'^{-1}&1\end{pmatrix}" /> とおくと、直接計算により</p>
                <BlockMath math="LAL^T=\begin{pmatrix}A'&\boldsymbol{0}\\\boldsymbol{0}^T&s\end{pmatrix},\qquad s=c-\boldsymbol{b}^TA'^{-1}\boldsymbol{b}" />
                <p className="mt-2">となる。<InlineMath math="\det L=1" /> であるから <InlineMath math="D_n=\det A=\det A'\cdot s=D_{n-1}s" /> であり、<InlineMath math="s=D_n/D_{n-1}>0" /> である。<InlineMath math="\boldsymbol{x}\neq\boldsymbol{0}" /> に対して <InlineMath math="\boldsymbol{w}=(L^T)^{-1}\boldsymbol{x}=(\boldsymbol{w}',w_n)\neq\boldsymbol{0}" /> とおくと、<InlineMath math="A=L^{-1}(LAL^T)(L^T)^{-1}" /> より</p>
                <BlockMath math="\boldsymbol{x}^TA\boldsymbol{x}=\boldsymbol{w}^T(LAL^T)\boldsymbol{w}=\boldsymbol{w}'^TA'\boldsymbol{w}'+s\,w_n^2" />
                <p className="mt-2">である。<InlineMath math="\boldsymbol{w}'\neq\boldsymbol{0}" /> なら第1項が正、<InlineMath math="\boldsymbol{w}'=\boldsymbol{0}" /> なら <InlineMath math="w_n\neq 0" /> より第2項が正であり、いずれの場合も <InlineMath math="\boldsymbol{x}^TA\boldsymbol{x}>0" /> となる。よって <InlineMath math="A" /> は正定値である。この議論は、主元 <InlineMath math="D_k/D_{k-1}" /> を用いて <InlineMath math="A=L_0DL_0^T" />（<InlineMath math="L_0" /> は対角成分が <InlineMath math="1" /> の下三角行列、<InlineMath math="D" /> は対角成分 <InlineMath math="D_k/D_{k-1}" /> の対角行列）と分解することに他ならない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                判定法を、具体的な行列に適用してみましょう。
            </p>


            <ContentBox type="example" title="Example 12.2-5 （シルベスターの判定法による正定値の判定）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> について <InlineMath math="D_1=2>0" />、<InlineMath math="D_2=\det A=4-1=3>0" /> であるから、Theorem 12.2-2 により <InlineMath math="A" /> は正定値である。Example 12.2-3 の固有値による判定と一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.2-6 （正定値でない例）">
                <p><InlineMath math="A=\begin{pmatrix}1&2\\2&1\end{pmatrix}" /> について <InlineMath math="D_1=1>0" /> であるが、<InlineMath math="D_2=1-4=-3<0" /> であるから、Theorem 12.2-2 により <InlineMath math="A" /> は正定値ではない。Example 12.2-4 で見たように、実際には不定である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                半正定値の場合に注意すべき点を補足します。
            </p>


            <ContentBox type="remark" title="半正定値の判定について">
                <p>半正定値かどうかは、首座小行列式が非負であることだけでは判定できません。例えば <InlineMath math="A=\begin{pmatrix}0&0\\0&-1\end{pmatrix}" /> は <InlineMath math="D_1=0" />、<InlineMath math="D_2=0" /> とすべて非負ですが、<InlineMath math="q(0,1)=-1<0" /> なので半正定値ではありません。半正定値であるための必要十分条件は、すべての主小行列式（行と同じ番号の列を選んだ小行列式）が非負であることです。</p>
            </ContentBox>



            <p className="leading-relaxed">
                以上で「定値性の分類」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §12.3 では「標準形への変換」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§12.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二次形式は、原点以外がすべて正になるか負になるか等の特性によって、<strong>正定値・半正定値・負定値・半負定値・不定</strong>に分類される（Definition 12.2-1）。</li>
                    <li>定値性は、その対称行列の<strong>固有値の符号</strong>がすべて揃っているかどうかで完全に判定できる。</li>
                    <li>固有値を直接求めなくても、<strong>シルベスターの判定法</strong>（すべての第 <InlineMath math="k" /> 次首座小行列式が正か）を用いることで、正定値性を判定できる（Theorem 12.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
