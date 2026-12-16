import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig8_5_1 } from '../figures/Figures';

export default function ProjectionOperators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節の射影定理（直交分解定理）により、任意のベクトル <InlineMath math="\boldsymbol{v}" /> は、ある部分空間 <InlineMath math="W" /> 上の成分 <InlineMath math="\boldsymbol{w}" /> と、その直交補空間 <InlineMath math="W^\perp" /> 上の成分 <InlineMath math="\boldsymbol{w}^\perp" /> に一意に分解できることがわかりました。<br />
                この「ベクトル <InlineMath math="\boldsymbol{v}" /> を入力して、成分 <InlineMath math="\boldsymbol{w}" /> だけを抽出して出力する」という操作そのものを、一つの線形変換（作用素）として定義し、その代数的な性質を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直交射影の定義と公式</h2>

            <p>
                直射日光を当てたときに、地面（部分空間 <InlineMath math="W" />）にできる「影」を求める操作であることから、「射影」と呼ばれます。
            </p>

            <ContentBox type="definition" title="Definition 8.5-1 （直交射影作用素 / Orthogonal Projection Operator）">
                <p>
                    内積空間 <InlineMath math="V" /> とその部分空間 <InlineMath math="W" /> を考える。<br />
                    射影定理により、任意の <InlineMath math="\boldsymbol{v} \in V" /> は <InlineMath math="\boldsymbol{v} = \boldsymbol{w} + \boldsymbol{w}^\perp" /> （ただし <InlineMath math="\boldsymbol{w} \in W, \boldsymbol{w}^\perp \in W^\perp" />）と一意に直交分解できる。
                </p>
                <p>
                    このとき、ベクトル <InlineMath math="\boldsymbol{v}" /> に対して、その <InlineMath math="W" /> 成分 <InlineMath math="\boldsymbol{w}" /> を対応させる線形変換 <InlineMath math="P: V \to V" /> を、<b><InlineMath math="W" /> の上への直交射影（作用素）</b>と呼ぶ。
                </p>
                <BlockMath math="P(\boldsymbol{v}) = \boldsymbol{w}" />
                <p>
                    （このとき、<InlineMath math="P" /> の像は <InlineMath math="\mathrm{Im}(P) = W" /> であり、核は <InlineMath math="\ker(P) = W^\perp" /> となる。）
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.5-1 （直線への射影）">
                <p><InlineMath math="\mathbb{R}^2" /> の直線 <InlineMath math="W=\mathrm{Span}\{(1,1)\}" /> への射影は <InlineMath math="P=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}" /> で表される。<InlineMath math="P(3,1)^T=\frac{1}{2}(4,4)^T=(2,2)^T" /> であり、残りの成分 <InlineMath math="(3,1)-(2,2)=(1,-1)" /> は <InlineMath math="W" /> と直交する。</p>
            </ContentBox>

            <Figure label="Figure 8.5-1" caption={<><InlineMath math="\mathbb{R}^2" /> の直線 <InlineMath math="W=\mathrm{Span}\{(1,1)\}" /> への正射影。<InlineMath math="v=(3,1)" /> は、<InlineMath math="W" /> の成分 <InlineMath math="Pv=(2,2)" /> と、<InlineMath math="W" /> に直交する成分 <InlineMath math="v-Pv=(1,-1)" /> の和に分かれる。</>}>
                <Fig8_5_1 />
            </Figure>

            <p className="leading-relaxed">
                Example 8.5-1 の計算は、一般の公式に整理できます。正規直交基底がわかっていれば、射影は内積の和として書けます。
            </p>


            <ContentBox type="proposition" title="Proposition 8.5-1 （正規直交基底による射影の公式）">
                <p><InlineMath math="W" /> の正規直交基底を <InlineMath math="\boldsymbol{u}_1,\dots,\boldsymbol{u}_k" /> とすると、<InlineMath math="\displaystyle P_W\boldsymbol{v}=\sum_{i=1}^k\langle\boldsymbol{v},\boldsymbol{u}_i\rangle\boldsymbol{u}_i" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                射影定理の分解に、基底による展開を組み合わせて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{w}=\sum\langle\boldsymbol{v},\boldsymbol{u}_i\rangle\boldsymbol{u}_i\in W" /> とおく。各 <InlineMath math="j" /> について <InlineMath math="\langle\boldsymbol{v}-\boldsymbol{w},\boldsymbol{u}_j\rangle=\langle\boldsymbol{v},\boldsymbol{u}_j\rangle-\langle\boldsymbol{v},\boldsymbol{u}_j\rangle=0" /> であるから、<InlineMath math="\boldsymbol{v}-\boldsymbol{w}" /> は <InlineMath math="W" /> の基底すべてと直交し、<InlineMath math="W^\perp" /> に属する。直交分解の一意性から <InlineMath math="P_W\boldsymbol{v}=\boldsymbol{w}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                公式を、具体的な単位ベクトルで確かめましょう。
            </p>


            <ContentBox type="example" title="Example 8.5-2 （正規直交基底による射影）">
                <p><InlineMath math="\boldsymbol{u}=(1,2,2)/3" /> は単位ベクトルである。これが張る直線への射影は、<InlineMath math="P_W(3,0,0)=\langle(3,0,0),\boldsymbol{u}\rangle\boldsymbol{u}=1\cdot\boldsymbol{u}=(1/3,2/3,2/3)" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影作用素の代数的特徴づけ</h2>

            <p>
                ある行列（または線形変換） <InlineMath math="T" /> が与えられたとき、それが「何らかの部分空間への直交射影」になっているかどうかは、その行列自身が持つ <InlineMath math="2" /> つのシンプルな代数的性質によって完全に判定することができます。
            </p>

            <ContentBox type="theorem" title="Theorem 8.5-1 （射影作用素の特徴づけ）">
                <p>
                    内積空間 <InlineMath math="V" /> 上の線形変換 <InlineMath math="P" /> が「何らかの部分空間への直交射影作用素」であるための必要十分条件は、<InlineMath math="P" /> が以下の2つの条件を両方とも満たすことである。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-3">
                    <li>
                        <strong>べき等性（Idempotence）：</strong><br />
                        <InlineMath math="P^2 = P" /> （2回射影しても、1回射影した結果から変わらない）
                    </li>
                    <li>
                        <strong>自己随伴性（Self-adjointness）：</strong><br />
                        任意の <InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in V" /> に対して、<InlineMath math="\langle P\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, P\boldsymbol{y} \rangle" /><br />
                        （行列表現を用いた場合、エルミート行列 <InlineMath math="P^* = P" /> または実対称行列 <InlineMath math="P^T = P" /> となること）
                    </li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                射影作用素が満たす代数的な性質を調べると、逆にその性質だけから射影であることを判定できます。必要性と十分性に分けて証明します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    まず必要性（直交射影ならばこの2条件を満たすこと）を示す。
                </p>
                <p className="font-bold">1. べき等性 (<InlineMath math="P^2 = P" />) の証明</p>
                <p>
                    直交射影 <InlineMath math="P" /> によって抽出される成分は、部分空間 <InlineMath math="W" /> 上のベクトル <InlineMath math="\boldsymbol{w}" /> である。<br />
                    ベクトルが最初から <InlineMath math="W" /> の要素であった場合、<InlineMath math="\boldsymbol{w} = \boldsymbol{w} + \boldsymbol{0}" /> （<InlineMath math="\boldsymbol{0} \in W^\perp" />）という直交分解になるため、そこから <InlineMath math="W" /> 成分を取り出すと <InlineMath math="\boldsymbol{w}" /> そのままになる。すなわち、
                </p>
                <BlockMath math="P(\boldsymbol{w}) = \boldsymbol{w} \quad (\text{if } \boldsymbol{w} \in W)" />
                <p>
                    任意の <InlineMath math="\boldsymbol{v} \in V" /> に対して、1回目の射影で <InlineMath math="P(\boldsymbol{v}) = \boldsymbol{w} \in W" /> を得る。これにもう一度 <InlineMath math="P" /> を適用すると、
                </p>
                <BlockMath math="P^2(\boldsymbol{v}) = P(P(\boldsymbol{v})) = P(\boldsymbol{w}) = \boldsymbol{w} = P(\boldsymbol{v})" />
                <p>
                    よって、すべてのベクトルに対して作用が等しいため全体として <InlineMath math="P^2 = P" /> が成り立つ。
                </p>

                <p className="font-bold mt-4">2. 自己随伴性 (<InlineMath math="\langle P\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, P\boldsymbol{y} \rangle" />) の証明</p>
                <p>
                    任意のベクトル <InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in V" /> を、それぞれ射影定理により <InlineMath math="W" /> 成分と <InlineMath math="W^\perp" /> 成分に分解する。
                </p>
                <BlockMath math="\boldsymbol{x} = \boldsymbol{x}_W + \boldsymbol{x}_{W^\perp}" />
                <BlockMath math="\boldsymbol{y} = \boldsymbol{y}_W + \boldsymbol{y}_{W^\perp}" />
                <p>
                    このとき、<InlineMath math="P\boldsymbol{x} = \boldsymbol{x}_W" /> および <InlineMath math="P\boldsymbol{y} = \boldsymbol{y}_W" /> である。<br />
                    まず左辺 <InlineMath math="\langle P\boldsymbol{x}, \boldsymbol{y} \rangle" /> を計算する。
                </p>
                <BlockMath math="\begin{aligned} \langle P\boldsymbol{x}, \boldsymbol{y} \rangle &= \langle \boldsymbol{x}_W, \boldsymbol{y}_W + \boldsymbol{y}_{W^\perp} \rangle \\ &= \langle \boldsymbol{x}_W, \boldsymbol{y}_W \rangle + \langle \boldsymbol{x}_W, \boldsymbol{y}_{W^\perp} \rangle \end{aligned}" />
                <p>
                    ここで、<InlineMath math="\boldsymbol{x}_W \in W" /> と <InlineMath math="\boldsymbol{y}_{W^\perp} \in W^\perp" /> は完全に直交しているため、第2項の内積は <InlineMath math="0" /> となる。よって、
                </p>
                <BlockMath math="\langle P\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}_W, \boldsymbol{y}_W \rangle" />
                <p>
                    次に右辺 <InlineMath math="\langle \boldsymbol{x}, P\boldsymbol{y} \rangle" /> を計算する。
                </p>
                <BlockMath math="\begin{aligned} \langle \boldsymbol{x}, P\boldsymbol{y} \rangle &= \langle \boldsymbol{x}_W + \boldsymbol{x}_{W^\perp}, \boldsymbol{y}_W \rangle \\ &= \langle \boldsymbol{x}_W, \boldsymbol{y}_W \rangle + \langle \boldsymbol{x}_{W^\perp}, \boldsymbol{y}_W \rangle \end{aligned}" />
                <p>
                    同様に、<InlineMath math="\boldsymbol{x}_{W^\perp} \in W^\perp" /> と <InlineMath math="\boldsymbol{y}_W \in W" /> は直交しているため第2項は <InlineMath math="0" />。よって、
                </p>
                <BlockMath math="\langle \boldsymbol{x}, P\boldsymbol{y} \rangle = \langle \boldsymbol{x}_W, \boldsymbol{y}_W \rangle" />
                <p>
                    両者が完全に一致したため、<InlineMath math="\langle P\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, P\boldsymbol{y} \rangle" /> が証明された。
                </p>
                <p className="mt-2 text-sm text-slate-500">
                    ※ 十分性（この2条件を満たす変換が直交射影になること）は以下で示す。
                </p>
                
                <p>十分性を示す。<InlineMath math="P^2=P" /> かつ <InlineMath math="\langle P\boldsymbol{x},\boldsymbol{y}\rangle=\langle\boldsymbol{x},P\boldsymbol{y}\rangle" /> とし、<InlineMath math="W=\mathrm{Im}\,P" /> とおく。任意の <InlineMath math="\boldsymbol{v}" /> を <InlineMath math="\boldsymbol{v}=P\boldsymbol{v}+(\boldsymbol{v}-P\boldsymbol{v})" /> と分けると、<InlineMath math="P\boldsymbol{v}\in W" /> である。また任意の <InlineMath math="W" /> の元 <InlineMath math="P\boldsymbol{y}" /> に対し、<InlineMath math="\langle\boldsymbol{v}-P\boldsymbol{v},P\boldsymbol{y}\rangle=\langle\boldsymbol{v},P\boldsymbol{y}\rangle-\langle\boldsymbol{v},P^2\boldsymbol{y}\rangle=0" /> となるので <InlineMath math="\boldsymbol{v}-P\boldsymbol{v}\in W^\perp" /> である。これは <InlineMath math="\boldsymbol{v}" /> の <InlineMath math="W" /> に関する直交分解であるから、<InlineMath math="P" /> は <InlineMath math="W" /> への直交射影作用素である。</p>
                
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                射影行列の性質を確認し、斜交射影との違いを見てみましょう。
            </p>


            <ContentBox type="example" title="Example 8.5-3 （射影行列の確認）">
                <p>Example 8.5-1 の <InlineMath math="P=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}" /> は、<InlineMath math="P^2=\frac{1}{4}\begin{pmatrix}2&2\\2&2\end{pmatrix}=P" /> を満たし、<InlineMath math="P^T=P" /> でもある。Theorem 8.5-1 の2条件を満たす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.5-4 （斜交射影）">
                <p><InlineMath math="Q=\begin{pmatrix}1&1\\0&0\end{pmatrix}" /> は <InlineMath math="Q^2=\begin{pmatrix}1&1\\0&0\end{pmatrix}=Q" /> を満たすが、<InlineMath math="Q^T=\begin{pmatrix}1&0\\1&0\end{pmatrix}\neq Q" /> である。べき等だが自己随伴でないので、<InlineMath math="Q" /> は直交射影ではなく、<InlineMath math="\mathrm{Im}\,Q=\mathrm{Span}\{\boldsymbol{e}_1\}" /> への斜めの射影である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                直交射影 <InlineMath math="P" /> に対して、<InlineMath math="I-P" /> もまた射影になります。
            </p>


            <ContentBox type="proposition" title="Proposition 8.5-2 （補射影）">
                <p><InlineMath math="P" /> が <InlineMath math="W" /> への直交射影のとき、<InlineMath math="I-P" /> は <InlineMath math="W^\perp" /> への直交射影である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                べき等性と自己随伴性を順に確かめます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(I-P)^2=I-2P+P^2=I-P" /> であり、<InlineMath math="(I-P)^*=I-P^*=I-P" /> であるから、<InlineMath math="I-P" /> はべき等かつ自己随伴である。<InlineMath math="W=\mathrm{Im}\,P" /> とおく。<InlineMath math="\mathrm{Im}(I-P)=\ker P" /> である（<InlineMath math="\boldsymbol{x}=(I-P)\boldsymbol{v}" /> なら <InlineMath math="P\boldsymbol{x}=P\boldsymbol{v}-P^2\boldsymbol{v}=\boldsymbol{0}" />、逆に <InlineMath math="P\boldsymbol{x}=\boldsymbol{0}" /> なら <InlineMath math="\boldsymbol{x}=(I-P)\boldsymbol{x}" />）。さらに <InlineMath math="\ker P=W^\perp" /> である。実際、<InlineMath math="P\boldsymbol{x}=\boldsymbol{0}" /> なら任意の <InlineMath math="P\boldsymbol{y}\in W" /> に対し <InlineMath math="\langle\boldsymbol{x},P\boldsymbol{y}\rangle=\langle P\boldsymbol{x},\boldsymbol{y}\rangle=0" /> より <InlineMath math="\boldsymbol{x}\in W^\perp" /> であり、逆に <InlineMath math="\boldsymbol{x}\in W^\perp" /> なら <InlineMath math="\|P\boldsymbol{x}\|^2=\langle P\boldsymbol{x},P\boldsymbol{x}\rangle=\langle\boldsymbol{x},P^2\boldsymbol{x}\rangle=\langle\boldsymbol{x},P\boldsymbol{x}\rangle=0" />（<InlineMath math="P\boldsymbol{x}\in W" />）より <InlineMath math="P\boldsymbol{x}=\boldsymbol{0}" /> である。したがって <InlineMath math="\mathrm{Im}(I-P)=W^\perp" /> であり、Theorem 8.5-1 により <InlineMath math="I-P" /> は <InlineMath math="W^\perp" /> への直交射影である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                補射影を具体的に計算してみましょう。
            </p>


            <ContentBox type="example" title="Example 8.5-5 （補射影の計算）">
                <p>Example 8.5-1 の <InlineMath math="P" /> に対し <InlineMath math="I-P=\frac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}" /> である。<InlineMath math="(1,-1)^T" /> に作用させると <InlineMath math="(1,-1)^T" /> のまま、<InlineMath math="(1,1)^T" /> に作用させると <InlineMath math="\boldsymbol{0}" /> となり、直線 <InlineMath math="\mathrm{Span}\{(1,-1)\}" /> への射影であることが確認できる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                射影の幾何学的なイメージを補足します。
            </p>




            <ContentBox type="remark" title="射影の幾何学的イメージ">
                <p>直交射影は、ベクトルに真上から光を当てたときに部分空間の上にできる「影」を取り出す操作と見なせます。影が <InlineMath math="P\boldsymbol{v}" /> であり、元のベクトルから影を引いた <InlineMath math="\boldsymbol{v}-P\boldsymbol{v}" /> が部分空間に垂直な成分です。<InlineMath math="P^2=P" /> は影のさらに影は同じ影であることを、<InlineMath math="P^*=P" /> は影の取り方が左右対称であることを表しています。Chapter 13 では、この射影を並べて行列を分解します。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「射影作用素の理論」の内容を、次にまとめます。次の第9章では「正規直交基底」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§8.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>空間全体からある部分空間上へ、光を当てて影を落とすように成分を抽出する変換を<strong>直交射影</strong>という（Definition 8.5-1）。</li>
                    <li>ある変換が直交射影であるための条件は、何回やっても結果が変わらない（<strong>べき等性 <InlineMath math="P^2 = P" /> </strong>）ことと、内積の反対側へ移せる（<strong>自己随伴性 <InlineMath math="P^* = P" /> </strong>）ことの2つに完全に集約される（Theorem 8.5-1）。</li>
                    <li>幾何学的に定義された「射影」という概念が、純粋に代数的な「2つの等式」へと翻訳された瞬間である。内積の世界から作用素（行列そのものの性質）の世界への入り口となる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
