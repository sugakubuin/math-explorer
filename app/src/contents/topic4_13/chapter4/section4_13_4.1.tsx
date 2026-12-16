import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LocalRingsOfVarieties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでは図形の全体を扱ってきました。この章では、1 つの点の近くだけに注目します。曲線が滑らかか、尖っているか、自分自身と交わっているかは、その点の近くを見ればわかる性質です。</p>

            <p className="leading-relaxed">点の近くの様子を調べるには、その点のまわりで定義された関数を集めます。こうして得られる局所環が、局所的な性質の情報をすべてもちます。幾何の性質を、可換環論で学んだ局所環の性質に翻訳するのが、この章の方針です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所環</h2>

            <ContentBox type="definition" title="Definition 4.1-1 (点の局所環)">
                <p><InlineMath math="X" /> を準射影多様体、<InlineMath math="a \in X" /> とする。<InlineMath math="a" /> を含む開集合 <InlineMath math="U" /> と <InlineMath math="U" /> 上の正則関数 <InlineMath math="\varphi" /> の組を、<InlineMath math="a" /> の近くで一致するものを同一視した類を<b>芽</b>という。芽の全体の環を <InlineMath math="\mathcal{O}_{X,a}" /> と書き、<InlineMath math="a" /> の<b>局所環</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (直線の局所環)">
                <p><InlineMath math="\mathbb{A}^1" /> の原点では、<InlineMath math="\mathcal{O}_{X,0} = \{ g(t)/h(t) \mid h(0) \neq 0 \}" /> である。これは <InlineMath math="k[t]" /> の <InlineMath math="(t)" /> での局所化である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義はすべての開近傍を使うので、そのままでは計算に向きません。しかしアフィンの場合、局所環は座標環の局所化になります。点で <InlineMath math="0" /> にならない関数を分母に許すという代数の操作が、点の近くに注目するという幾何の操作にちょうど対応します。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (局所化との一致)">
                <p><InlineMath math="X" /> をアフィン代数的集合、<InlineMath math="a \in X" /> とする。このとき次が成り立つ。</p>
                <BlockMath math="\mathcal{O}_{X,a} \cong k[X]_{\mathfrak{m}_a}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g/h" />（<InlineMath math="h(a) \neq 0" />）は <InlineMath math="D(h)" /> 上の正則関数の芽を定め、環準同型 <InlineMath math="k[X]_{\mathfrak{m}_a} \to \mathcal{O}_{X,a}" /> を与える。全射性は、正則関数の定義による。<InlineMath math="g/h" /> の芽が <InlineMath math="0" /> なら、<InlineMath math="g" /> は <InlineMath math="a" /> の近くの基本開集合 <InlineMath math="D(u)" /> で消えるので、<InlineMath math="u g = 0" /> である。<InlineMath math="u(a) \neq 0" /> なので、<InlineMath math="g/h = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これにより、局所環の性質は環論の性質として調べられます。名前のとおり、極大イデアルはただ 1 つで、それは点で <InlineMath math="0" /> になる関数の全体です。</p>

            <ContentBox type="corollary" title="Corollary 4.1-1 (局所環の構造)">
                <p><InlineMath math="\mathcal{O}_{X,a}" /> は、<InlineMath math="a" /> で <InlineMath math="0" /> になる芽の全体を極大イデアル <InlineMath math="\mathfrak{m}" /> とするネーター局所環で、<InlineMath math="\mathcal{O}_{X,a}/\mathfrak{m} \cong k" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a" /> のアフィン開近傍をとれば（Theorem 3.4-1）、局所環はネーター環の局所化で、ネーター局所環である。値をとる写像 <InlineMath math="\mathcal{O}_{X,a} \to k" /> は全射で、核は <InlineMath math="\mathfrak{m}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">局所環が同じなら、点の近くの様子は同じだと考えます。逆に、局所環の性質の違いから、点の形の違いがわかります。特異点の局所環を見てみます。</p>

            <ContentBox type="example" title="Example 4.1-2 (尖点の局所環)">
                <p><InlineMath math="X = V(y^2 - x^3)" /> の原点の局所環は <InlineMath math="(k[x, y]/(y^2 - x^3))_{(x, y)}" /> である。商体の元 <InlineMath math="t = y/x" /> は <InlineMath math="t^2 = x" /> より整だが、この環に入らない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次元と関数体</h2>

            <p className="leading-relaxed">尖点の局所環は整閉でなく、直線の局所環とは性質が違います。一方で、次元のように、点の取り方によらない量もあります。既約な多様体では、次元と関数体は、どの点の近くの情報からも定まります。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (次元の局所性)">
                <p><InlineMath math="X" /> を既約な準射影多様体とする。<InlineMath math="X" /> の次元は <InlineMath math="\mathrm{tr.deg}_k \, k(X)" /> で、任意の点 <InlineMath math="a" /> で <InlineMath math="\dim \mathcal{O}_{X,a} = \dim X" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>既約な閉部分集合の鎖は、最小の集合と交わるアフィン開集合 <InlineMath math="U" /> に制限しても鎖なので、長さは <InlineMath math="\dim U" /> 以下である。<InlineMath math="U" /> の鎖の閉包は <InlineMath math="X" /> の鎖なので、<InlineMath math="\dim X = \dim U = \mathrm{tr.deg} \, k(X)" /> である（Theorem 2.4-1）。後半は、アフィン開近傍で <InlineMath math="\dim \mathcal{O}_{X,a} = \mathrm{ht} \, \mathfrak{m}_a" /> なので、Theorem 2.4-2 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">アフィンの場合に第2章で示したことが、準射影多様体にもそのまま広がります。射影多様体でも、アフィン開集合に移って次元が読み取れます。</p>

            <ContentBox type="example" title="Example 4.1-3 (射影多様体の次元)">
                <p><InlineMath math="\mathbb{P}^2" /> の次元は <InlineMath math="2" />、円錐曲線 <InlineMath math="V(X_1^2 - X_0 X_2)" /> の次元は <InlineMath math="1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">局所環は、点の近くだけを見るための道具です。大域的な情報とは相補的な関係にあることに、触れておきます。</p>

            <ContentBox type="remark" title="局所と大域">
                <p>射影多様体では、大域的な正則関数は定数しかありません。それでも局所環には、点の近くの豊かな情報が含まれます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、局所環を定義し、座標環の局所化として計算できることを示しました。次の節では、局所環の極大イデアルから接空間を作ります。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>点の局所環は、正則関数の芽の環である。</li>
                    <li>アフィンでは <InlineMath math="\mathcal{O}_{X,a} \cong k[X]_{\mathfrak{m}_a}" /> である。</li>
                    <li>既約なら <InlineMath math="\dim \mathcal{O}_{X,a} = \dim X = \mathrm{tr.deg} \, k(X)" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
