import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SchwarzReflectionPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">領域の境界の上で実数値をとる正則関数は、境界の向こう側へ自然に延長できます。本節では、このシュワルツの鏡像の原理を示します。解析接続を具体的に実行する、最も基本的な方法です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">一致の定理によれば、解析接続はあっても一通りです。しかし、実際にどうやって延長するかは別の問題です。関数に対称性がある場合には、折り返しという具体的な操作で延長できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">実軸に関する鏡像の原理</h2>
            <p className="leading-relaxed">実軸に関して対称な領域 <InlineMath math="U" /> を考えます。上半平面の部分を <InlineMath math="U^+ = \{ z \in U \mid \mathrm{Im}\, z > 0 \}" />、下半平面の部分を <InlineMath math="U^-" />、実軸上の部分を <InlineMath math="I = U \cap \mathbb{R}" /> とします。まず、貼り合わせた関数が正則になる条件を調べます。</p>

            <ContentBox type="lemma" title="Lemma 8.4-1 (実軸をまたぐ正則性)">
                <p><InlineMath math="F \colon U \to \mathbb{C}" /> が連続で、<InlineMath math="U^+" /> と <InlineMath math="U^-" /> で正則ならば、<InlineMath math="F" /> は <InlineMath math="U" /> 全体で正則である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>モレラの定理により、<InlineMath math="I" /> の各点の近くの円板で、任意の三角形の周に沿う積分が <InlineMath math="0" /> であることを示せばよい。三角形が上側か下側の開半平面にあれば、コーシーの積分定理より <InlineMath math="0" /> である。</p>
                <p>三角形が実軸と交わる場合は、実軸で分割して、上側の多角形と下側の多角形に分ける。上側の部分を虚部方向に <InlineMath math="\varepsilon > 0" /> だけ平行移動した周の積分は、<InlineMath math="U^+" /> で正則なので <InlineMath math="0" /> である。<InlineMath math="F" /> は一様連続なので、<InlineMath math="\varepsilon \to 0" /> で元の周の積分に収束する。下側も同様である。実軸上の辺は向きが逆の2回の積分で打ち消し合うので、全体の積分は <InlineMath math="0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題を使って、対称な位置の値を定めます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (シュワルツの鏡像の原理)">
                <p><InlineMath math="f \colon U^+ \cup I \to \mathbb{C}" /> が連続で、<InlineMath math="U^+" /> で正則であり、<InlineMath math="I" /> 上で実数値をとるとする。このとき次の <InlineMath math="F" /> は <InlineMath math="U" /> で正則で、<InlineMath math="f" /> の解析接続である。</p>
                <BlockMath math="F(z) = \begin{cases} f(z) & (z \in U^+ \cup I) \\ \overline{f(\bar{z})} & (z \in U^-) \end{cases}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U^-" /> で <InlineMath math="g(z) = \overline{f(\bar{z})}" /> とおく。<InlineMath math="a \in U^-" /> の近くで <InlineMath math="f" /> を <InlineMath math="\bar{a}" /> のまわりに <InlineMath math="\displaystyle f(\zeta) = \sum c_n (\zeta - \bar{a})^n" /> と展開すると、<InlineMath math="\displaystyle g(z) = \sum \overline{c_n} (z - a)^n" /> となるので <InlineMath math="g" /> は正則である。</p>
                <p><InlineMath math="x \in I" /> では <InlineMath math="f(x)" /> が実数なので、<InlineMath math="z \to x" />（<InlineMath math="z \in U^-" />）のとき <InlineMath math="g(z) \to \overline{f(x)} = f(x)" /> である。よって <InlineMath math="F" /> は <InlineMath math="U" /> で連続になる。Lemma 8.4-1 より <InlineMath math="F" /> は正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">延長は一致の定理により一通りしかありません。</p>

            <ContentBox type="example" title="Example 8.4-1 (対称性の読み取り)">
                <p>整関数 <InlineMath math="f" /> が実軸上で実数値をとれば、<InlineMath math="F" /> と <InlineMath math="f" /> は上半平面で一致するので、全平面で <InlineMath math="f(z) = \overline{f(\bar{z})}" /> である。<InlineMath math="e^z" />、<InlineMath math="\sin z" />、実係数多項式はこの関係を満たす。特に実係数多項式の虚数の零点は、共役とともに現れる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">実軸をはさんだ対称性を使いました。同じ考え方は、円周を境界とする場合にも通用します。円を直線に写して考えれば、折り返しに対応する操作が何かがわかります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">円周に関する鏡像と応用</h2>
            <p className="leading-relaxed">一次分数変換は円と直線を移し合うので、鏡像の原理は円周にも使えます。単位円 <InlineMath math="|z| = 1" /> に関する鏡像の点は <InlineMath math="1/\bar{z}" /> です。</p>

            <ContentBox type="definition" title="Definition 8.4-1 (円に関する鏡像)">
                <p>中心 <InlineMath math="c" />、半径 <InlineMath math="R" /> の円に関する点 <InlineMath math="z \neq c" /> の<b>鏡像（反転、reflection、inversion）</b>を、次の点 <InlineMath math="z^{\ast}" /> と定める。<InlineMath math="c" /> の鏡像は無限遠点とする。</p>
                <BlockMath math="z^{\ast} = c + \frac{R^2}{\bar{z} - \bar{c}}" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-2 (単位円に関する鏡像)">
                <p><InlineMath math="c = 0" />、<InlineMath math="R = 1" /> では <InlineMath math="z^{\ast} = 1/\bar{z}" /> である。<InlineMath math="z = 1/2" /> の鏡像は <InlineMath math="2" />、<InlineMath math="z = i/3" /> の鏡像は <InlineMath math="3i" /> である。円周上の点は自分自身に移る。</p>
            </ContentBox>
            <p className="leading-relaxed">折り返しの考え方は、値が実数である場合だけでなく、境界の円周を円周に写す場合にも使えます。</p>

            <p className="leading-relaxed">次の命題は、円周を保つ関数が、鏡像の関係も保つことを示します。</p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (単位円板の延長)">
                <p><InlineMath math="f" /> が単位円の閉円板を含む開集合で正則で、<InlineMath math="|z| = 1" /> ならば <InlineMath math="|f(z)| = 1" /> であるとする。このとき、単位円周を含むある円環の上で <InlineMath math="f(z) \neq 0" /> であり、次が成り立つ。</p>
                <BlockMath math="f \Bigl( \frac{1}{\bar{z}} \Bigr) = \frac{1}{\overline{f(z)}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(z) = f(z) \overline{f(1/\bar{z})}" /> は、円周の近くの細い円環で正則である。後ろの因子が <InlineMath math="z" /> のべき級数の形に書けるからである。円周上では <InlineMath math="1/\bar{z} = z" /> なので <InlineMath math="g = |f|^2 = 1" /> となる。一致の定理より、円環全体で <InlineMath math="g = 1" /> である。これを書き直すと主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この関係を使うと、円板を円板に写す関数の形が決まります。</p>

            <ContentBox type="example" title="Example 8.4-3 (有理関数への制限)">
                <p>整関数 <InlineMath math="f" /> が単位円周を単位円周に写すとする。<InlineMath math="f(z) \overline{f(1/\bar{z})} = 1" /> が <InlineMath math="z \neq 0" /> で成り立つ。<InlineMath math="f(a) = 0" />（<InlineMath math="a \neq 0" />）とすると、<InlineMath math="z = a" /> で左辺は <InlineMath math="0" /> になるので、<InlineMath math="f" /> の零点は原点に限る。そこで <InlineMath math="f(z) = z^n h(z)" />（<InlineMath math="h" /> は零点のない整関数）と書くと、<InlineMath math="h(z) = 1 / \overline{h(1/\bar{z})}" /> を得る。右辺は <InlineMath math="z \to \infty" /> で <InlineMath math="1/\overline{h(0)}" /> に収束するので、<InlineMath math="h" /> は有界である。リウヴィルの定理より <InlineMath math="h" /> は定数 <InlineMath math="c" />（<InlineMath math="|c| = 1" />）で、<InlineMath math="f(z) = c z^n" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="境界値問題の鏡像法">
                <p>静電気学では、接地した平面の前の点電荷の電場を、反対側に置いた逆符号の仮想の電荷で表します。鏡像の原理は、この「鏡像法」の正則関数版です。実軸上で実部が <InlineMath math="0" /> の調和関数を奇関数として延長する操作も、同じ考え方です。多角形領域への等角写像（シュワルツ＝クリストッフェルの公式）の導出でも、中心的な役割を果たします。</p>
            </ContentBox>
            <p className="leading-relaxed">鏡像の原理は、境界での値の条件が、境界の外側での関数の姿まで決めてしまうことを示しています。正則関数の強い剛性が、ここにも現れています。</p>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実軸で連続で、両側で正則な関数は、全体で正則である。</li>
                    <li>実軸上で実数値をとる正則関数は、<InlineMath math="\overline{f(\bar{z})}" /> によって下側へ接続できる。</li>
                    <li>円に関する鏡像でも、同様の原理が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
