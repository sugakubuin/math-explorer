import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_4_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この節では、これまでの章で作った代数が、ホップ代数の構造をもつかどうかを調べます。鍵になるのは普遍性です。余積も余単位もアンチポードも、生成元の行き先を決めて普遍性で延長すれば作れます。しかも、条件の確認は生成元の上で行えば十分です。</p>

            <p className="leading-relaxed">テンソル代数、対称代数、そしてリー環の普遍包絡代数では、生成元を原始元にすることで構造が入ります。外積代数だけは事情が異なり、符号の規則を取り入れる必要があります。</p>

            <p className="leading-relaxed">以下の例では、いずれも生成元の集合がはっきりしています。テンソル代数と対称代数では <InlineMath math="V" /> の元、普遍包絡代数ではリー環の元です。生成元の上で公理が成り立つことを見れば、残りは準同型の性質が自動的に保証してくれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テンソル代数と対称代数</h2>

            <ContentBox type="proposition" title="Proposition 4.4-1 (テンソル代数と対称代数のホップ構造)">
                <p><InlineMath math="T(V)" /> と <InlineMath math="S(V)" /> は、<InlineMath math="v \in V" /> に対して</p>
                <BlockMath math="\begin{aligned} \Delta v &= v \otimes 1 + 1 \otimes v, \\ \varepsilon v &= 0, \quad S v = -v \end{aligned}" />
                <p className="mt-2">を満たすホップ代数の構造をもち、余可換である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>テンソル代数の普遍性（3-11 多重線形代数学I の Theorem 3.2-1）により、<InlineMath math="\Delta" />、<InlineMath math="\varepsilon" /> は代数準同型として延長される。余結合法則と余単位の条件は、両辺が代数準同型で <InlineMath math="V" /> 上で一致するから成り立つ。<InlineMath math="S" /> は反対代数への準同型として延長すると、反準同型になる。生成元では <InlineMath math="S v + v = 0" /> だから、生成元での確認の補題が使える。</p>
                <p className="mt-2"><InlineMath math="S(V)" /> では、<InlineMath math="S(V) \otimes S(V)" /> が可換なので、対称代数の普遍性で同じように作れる。余可換性は生成元上で明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対称代数の場合、余積は多項式の加法公式とみなせます。</p>

            <ContentBox type="example" title="Example 4.4-1 (対称代数の余積)">
                <p><InlineMath math="v, w \in V" /> について</p>
                <BlockMath math="\begin{aligned} \Delta (v w) &= vw \otimes 1 + v \otimes w \\ &\quad + w \otimes v + 1 \otimes vw \end{aligned}" />
                <p className="mt-2">である。アンチポードは <InlineMath math="S(vw) = (-w)(-v) = vw" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍包絡代数</h2>

            <p className="leading-relaxed">原始元は交換子で閉じていました。この性質を抽象化したものがリー環です。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (リー環と普遍包絡代数)">
                <p>ベクトル空間 <InlineMath math="\mathfrak{g}" /> に双線形な<b>括弧積</b> <InlineMath math="[\,,]" /> があり、<InlineMath math="[x, x] = 0" /> とヤコビの恒等式</p>
                <BlockMath math="[x, [y, z]] + [y, [z, x]] + [z, [x, y]] = 0" />
                <p className="mt-2">を満たすとき、<InlineMath math="\mathfrak{g}" /> を<b>リー環</b>（Lie algebra、リー代数）という。<InlineMath math="x \otimes y - y \otimes x - [x, y]" /> 全体が生成する両側イデアルで <InlineMath math="T(\mathfrak{g})" /> を割った代数 <InlineMath math="U(\mathfrak{g})" /> を<b>普遍包絡代数</b>（universal enveloping algebra）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (行列のリー環)">
                <p><InlineMath math="M_n(K)" /> は <InlineMath math="[A, B] = AB - BA" /> でリー環になる。これを <InlineMath math="\mathfrak{gl}_n" /> と書く。トレースが <InlineMath math="0" /> の2次行列は部分リー環 <InlineMath math="\mathfrak{sl}_2" /> をなし、</p>
                <BlockMath math="e = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \ f = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}, \ h = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}" />
                <p className="mt-2">は <InlineMath math="[h, e] = 2e" />、<InlineMath math="[h, f] = -2f" />、<InlineMath math="[e, f] = h" /> を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="U(\mathfrak{g})" /> の普遍性は、定義から直ちに分かります。代数 <InlineMath math="A" /> への線形写像 <InlineMath math="f" /> が <InlineMath math="f([x,y]) = f(x) f(y) - f(y) f(x)" /> を満たせば、<InlineMath math="U(\mathfrak{g})" /> からの代数準同型に延長されます。括弧積がすべて <InlineMath math="0" /> のとき、<InlineMath math="U(\mathfrak{g})" /> は対称代数 <InlineMath math="S(\mathfrak{g})" /> にほかなりません。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (普遍包絡代数はホップ代数)">
                <p><InlineMath math="U(\mathfrak{g})" /> は、<InlineMath math="x \in \mathfrak{g}" /> について <InlineMath math="\Delta x = x \otimes 1 + 1 \otimes x" />、<InlineMath math="\varepsilon x = 0" />、<InlineMath math="S x = -x" /> を満たす余可換なホップ代数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>原始元の性質の計算から、<InlineMath math="x \mapsto x \otimes 1 + 1 \otimes x" /> は括弧積を交換子に移す。<InlineMath math="x \mapsto 0" /> も同様である。よって <InlineMath math="\Delta" /> と <InlineMath math="\varepsilon" /> が得られる。</p>
                <p className="mt-2"><InlineMath math="x \mapsto -x" /> を反対代数への写像とみると、反対代数の交換子は <InlineMath math="(-y)(-x) - (-x)(-y) = -[x, y]" /> なので条件を満たし、反準同型 <InlineMath math="S" /> が得られる。残りの公理は生成元の上で確かめられ、アンチポードの条件は前節の補題による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">外積代数の超ホップ構造</h2>

            <p className="leading-relaxed">外積代数で同じことをすると、うまくいきません。標数が <InlineMath math="2" /> でなければ、通常のテンソル積の中で</p>

            <BlockMath math="(v \otimes 1 + 1 \otimes v)^2 = 2 \, v \otimes v" />

            <p className="leading-relaxed">となり、<InlineMath math="0" /> にならないからです。そこで、次数の偶奇に応じた符号を付けた積を使います。</p>

            <ContentBox type="definition" title="Definition 4.4-2 (次数付きテンソル積と超ホップ代数)">
                <p>偶奇に分かれた代数 <InlineMath math="A, B" /> の斉次元に対し</p>
                <BlockMath math="(a \otimes b)(c \otimes d) = (-1)^{|b| |c|} a c \otimes b d" />
                <p className="mt-2">で定まる積を<b>次数付きテンソル積</b>（graded tensor product）という。<InlineMath math="|a|" /> は <InlineMath math="a" /> の次数である。ホップ代数の定義で、<InlineMath math="H \otimes H" /> の積をこの積に取り替えたものを<b>超ホップ代数</b>（Hopf superalgebra）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (符号の確認)">
                <p><InlineMath math="v \in V" /> を外積代数の1次の元とすると</p>
                <BlockMath math="(1 \otimes v)(v \otimes 1) = -v \otimes v" />
                <p className="mt-2">となる。一方 <InlineMath math="(v \otimes 1)(1 \otimes v) = v \otimes v" /> なので、2つの和は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">符号の規則を入れると、交差する2つの項が打ち消し合います。これで外積代数の普遍性が使えるようになります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (外積代数は超ホップ代数)">
                <p><InlineMath math="\Lambda(V)" /> は、<InlineMath math="\Delta v = v \otimes 1 + 1 \otimes v" />、<InlineMath math="\varepsilon v = 0" />、<InlineMath math="S v = -v" /> を満たす超ホップ代数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次数付きテンソル積は結合的である。例の計算から <InlineMath math="(\Delta v)^2 = 0" /> なので、外積代数の普遍性（Proposition 1.4-1）により <InlineMath math="\Delta" /> が得られる。余結合法則と余単位の条件は生成元上で確かめられる。</p>
                <p className="mt-2"><InlineMath math="S" /> を、<InlineMath math="k" /> 次の元に <InlineMath math="(-1)^k" /> を掛ける代数自己同型とする。<InlineMath math="\Lambda(V)" /> は超可換だから、積の写像 <InlineMath math="\mu : \Lambda \otimes \Lambda \to \Lambda" /> は次数付きテンソル積からの代数準同型である。よって <InlineMath math="\mu (S \otimes \mathrm{id}) \Delta" /> は代数準同型で、<InlineMath math="v" /> を <InlineMath math="-v + v = 0" /> に移すので <InlineMath math="\eta \varepsilon" /> に等しい。<InlineMath math="\mathrm{id} * S" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2次の元の余積を計算すると、符号が現れる様子が分かります。</p>

            <ContentBox type="example" title="Example 4.4-4 (外積の余積)">
                <p><InlineMath math="v, w \in V" /> について</p>
                <BlockMath math="\begin{aligned} \Delta (v \wedge w) &= (v \wedge w) \otimes 1 + v \otimes w \\ &\quad - w \otimes v + 1 \otimes (v \wedge w) \end{aligned}" />
                <p className="mt-2">である。対称代数の場合と比べると、第3項の符号が異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、符号の規則を一貫して使えば、外積代数も対称代数と平行に扱えます。偶奇の区別をもつベクトル空間の上で考えると、両者は一つの「超」対称代数の特別な場合になります。</p>

            <ContentBox type="remark" title="コホモロジーとホップ代数">
                <p>ホップ代数の名前は、位相幾何学者のホップに由来します。積をもつ空間（たとえば群）のコホモロジーには、掛け算から余積が誘導されます。ホップはこの構造を使って、コンパクトなリー群のコホモロジーが、奇数次の生成元の外積代数になることを示しました。ここで見た超ホップ構造は、その原型です。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの例は、すべて可換か余可換でした。次の節では、どちらでもない例を調べます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="T(V)" />、<InlineMath math="S(V)" />、<InlineMath math="U(\mathfrak{g})" /> は、生成元を原始元とする余可換なホップ代数である。</li>
                    <li><InlineMath math="U(\mathfrak{g})" /> は、括弧積が交換子になるように作った代数である。</li>
                    <li><InlineMath math="\Lambda(V)" /> は通常のホップ代数ではなく、超ホップ代数である。</li>
                    <li>構造の写像は普遍性で作り、条件は生成元で確かめる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
