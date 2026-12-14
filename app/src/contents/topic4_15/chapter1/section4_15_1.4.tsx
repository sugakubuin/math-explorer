import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_1_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">いくつかの表現が分かると、それらを組み合わせて新しい表現を作ることができます。直和は最も簡単な組み合わせですが、それだけでは新しい既約表現は生まれません。この節で扱うテンソル積や双対は、まったく新しい成分を含む表現を作り出します。表現の一覧を作るときの主な材料になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベクトル空間のテンソル積</h2>

            <p className="leading-relaxed">2つの表現空間から「積」の空間を作りたいのですが、直和とは違い、<InlineMath math="(v, w)" /> の両方について線形になる積がほしいのです。そのような空間は、双線形写像を使って具体的に作れます。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (テンソル積)">
                <p><InlineMath math="V, W" /> を有限次元ベクトル空間とする。双対空間の直積 <InlineMath math="V^{*} \times W^{*}" /> 上の双線形形式全体のなすベクトル空間を <InlineMath math="V \otimes W" /> と書き、<InlineMath math="V" /> と <InlineMath math="W" /> の<b>テンソル積</b>（tensor product）という。<InlineMath math="v \in V" />、<InlineMath math="w \in W" /> に対し、元 <InlineMath math="v \otimes w \in V \otimes W" /> を</p>
                <BlockMath math="(v \otimes w)(f, h) = f(v) \, h(w)" />
                <p className="mt-2">で定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (行列としてのテンソル積)">
                <p><InlineMath math="V = W = \mathbb{C}^2" /> では、双線形形式は 2 次正方行列で表される。<InlineMath math="v \otimes w" /> に対応する行列は <InlineMath math="v \, {}^{t}w" /> であり、階数が <InlineMath math="1" /> 以下である。単位行列に対応する <InlineMath math="e_1 \otimes e_1 + e_2 \otimes e_2" /> は、1つの <InlineMath math="v \otimes w" /> の形には書けない。</p>
            </ContentBox>

            <p className="leading-relaxed">この例が示すように、テンソル積の元は、一般には <InlineMath math="v \otimes w" /> の形の元の和です。そこで基底と、写像を作るための性質を確認します。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (テンソル積の基底と普遍性)">
                <p><InlineMath math="(e_i)" /> を <InlineMath math="V" /> の基底、<InlineMath math="(f_j)" /> を <InlineMath math="W" /> の基底とする。</p>
                <p className="mt-2">(1) <InlineMath math="(e_i \otimes f_j)" /> は <InlineMath math="V \otimes W" /> の基底であり、<InlineMath math="\dim (V \otimes W) = \dim V \cdot \dim W" /> である。</p>
                <p className="mt-2">(2) 任意の双線形写像 <InlineMath math="B : V \times W \to U" /> に対し、線形写像 <InlineMath math="\tilde{B} : V \otimes W \to U" /> で次を満たすものがただ一つ存在する。</p>
                <BlockMath math="\tilde{B}(v \otimes w) = B(v, w)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 双対基底 <InlineMath math="(e_k^{*})" />、<InlineMath math="(f_l^{*})" /> に対し、<InlineMath math="(e_i \otimes f_j)(e_k^{*}, f_l^{*})" /> は <InlineMath math="(i, j) = (k, l)" /> のとき <InlineMath math="1" />、そうでないとき <InlineMath math="0" /> である。よって一次独立である。双線形形式は基底の組での値で決まるから、空間の次元は <InlineMath math="\dim V \cdot \dim W" /> であり、基底になる。</p>
                <p className="mt-2">(2) <InlineMath math="\tilde{B}(e_i \otimes f_j) = B(e_i, f_j)" /> で線形写像を定める。<InlineMath math="v \otimes w" /> は <InlineMath math="v, w" /> について双線形だから、両辺を展開すれば等式が成り立つ。一意性は、<InlineMath math="v \otimes w" /> の形の元が全体を張ることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(2) により、線形写像 <InlineMath math="A : V \to V" /> と <InlineMath math="B : W \to W" /> に対して、<InlineMath math="v \otimes w" /> を <InlineMath math="Av \otimes Bw" /> に移す線形写像 <InlineMath math="A \otimes B" /> が定まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表現のテンソル積と双対</h2>

            <p className="leading-relaxed">群の作用は、それぞれの因子に同時に働かせるのが自然です。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (テンソル積表現と双対表現)">
                <p><InlineMath math="V, W" /> を <InlineMath math="G" /> の表現とする。</p>
                <p className="mt-2">(1) <InlineMath math="g(v \otimes w) = gv \otimes gw" /> で定まる <InlineMath math="V \otimes W" /> 上の表現を<b>テンソル積表現</b>という。</p>
                <p className="mt-2">(2) 双対空間 <InlineMath math="V^{*}" /> 上の次の表現を<b>双対表現</b>（dual representation）という。</p>
                <BlockMath math="(gf)(v) = f(g^{-1} v)" />
                <p className="mt-2">(3) 線形写像の空間 <InlineMath math="\mathrm{Hom}(V, W)" /> には、次の表現が定まる。</p>
                <BlockMath math="(gT)(v) = g \, T(g^{-1} v)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (1次の表現の積と双対)">
                <p><InlineMath math="C_n" /> の 1 次の表現 <InlineMath math="\lambda_k(r) = \omega^k" /> について、テンソル積は <InlineMath math="r" /> の作用が <InlineMath math="\omega^k \omega^l" /> だから <InlineMath math="\lambda_{k+l}" /> である。双対は <InlineMath math="f(r^{-1} v)" /> より <InlineMath math="\omega^{-k}" /> 倍だから <InlineMath math="\lambda_{-k}" /> である。番号は <InlineMath math="n" /> を法として考える。</p>
            </ContentBox>

            <p className="leading-relaxed">逆元を使うのは、<InlineMath math="(gh)f = g(hf)" /> が成り立つようにするためです。3つの構成の間には、次の関係があります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (線形写像の空間)">
                <p><InlineMath math="V, W" /> を <InlineMath math="G" /> の表現とする。</p>
                <p className="mt-2">(1) <InlineMath math="f \otimes w" /> を <InlineMath math="v \mapsto f(v) w" /> に移す写像は、表現の同型 <InlineMath math="V^{*} \otimes W \cong \mathrm{Hom}(V, W)" /> を与える。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{Hom}(V, W)" /> の <InlineMath math="G" /> で不変な元の全体は、<InlineMath math="\mathrm{Hom}_G(V, W)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 普遍性により線形写像が定まる。基底 <InlineMath math="e_i^{*} \otimes f_j" /> は行列単位に移るので同型である。<InlineMath math="gf \otimes gw" /> の像は</p>
                <BlockMath math="v \mapsto f(g^{-1} v) \, gw" />
                <p className="mt-2">であり、これは <InlineMath math="f \otimes w" /> の像に <InlineMath math="g" /> を作用させたものである。</p>
                <p className="mt-2">(2) <InlineMath math="gT = T" /> がすべての <InlineMath math="g" /> で成り立つことは、<InlineMath math="g T(g^{-1} v) = T(v)" />、すなわち <InlineMath math="T(g^{-1} v) = g^{-1} T(v)" /> と同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題は、絡作用素を「不変な元」として数えられることを示しています。指標の直交関係の証明で、中心的な役割を果たします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対称積と交代積</h2>

            <p className="leading-relaxed"><InlineMath math="V \otimes V" /> には、2つの因子を入れ替える操作があります。この操作は群の作用と可換なので、表現はさらに分かれます。</p>

            <ContentBox type="definition" title="Definition 1.4-3 (対称積と交代積)">
                <p><InlineMath math="\tau : V \otimes V \to V \otimes V" /> を <InlineMath math="\tau(v \otimes w) = w \otimes v" /> で定める。固有値 <InlineMath math="1" /> の固有空間 <InlineMath math="S^2 V" /> を 2 次の<b>対称積</b>（symmetric square）、固有値 <InlineMath math="-1" /> の固有空間 <InlineMath math="\Lambda^2 V" /> を 2 次の<b>交代積</b>（exterior square）という。<InlineMath math="\mathrm{Sym}^2 V" />、<InlineMath math="\wedge^2 V" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-3 (2次元の場合)">
                <p><InlineMath math="V" /> の基底を <InlineMath math="e_1, e_2" /> とすると、<InlineMath math="S^2 V" /> の基底は</p>
                <BlockMath math="e_1 \otimes e_1, \ e_2 \otimes e_2, \ e_1 \otimes e_2 + e_2 \otimes e_1" />
                <p className="mt-2">であり、<InlineMath math="\Lambda^2 V" /> の基底は <InlineMath math="e_1 \otimes e_2 - e_2 \otimes e_1" /> である。行列式が <InlineMath math="d" /> の変換は、<InlineMath math="\Lambda^2 V" /> では <InlineMath math="d" /> 倍として働く。</p>
            </ContentBox>

            <p className="leading-relaxed">一般の次元でも、2つの固有空間は群の作用で保たれ、全体はその直和になります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-3 (対称積と交代積への分解)">
                <p><InlineMath math="V" /> を <InlineMath math="n" /> 次の表現とすると、<InlineMath math="S^2 V" /> と <InlineMath math="\Lambda^2 V" /> は不変部分空間であり</p>
                <BlockMath math="V \otimes V = S^2 V \oplus \Lambda^2 V" />
                <p className="mt-2">が成り立つ。次元はそれぞれ <InlineMath math="n(n+1)/2" /> と <InlineMath math="n(n-1)/2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau" /> は <InlineMath math="g(v \otimes w)" /> の入れ替えと可換だから絡作用素であり、固有空間は不変である。<InlineMath math="\tau^2 = \mathrm{id}" /> だから、任意の <InlineMath math="t" /> は</p>
                <BlockMath math="t = \frac{t + \tau t}{2} + \frac{t - \tau t}{2}" />
                <p className="mt-2">と一意に分解する。基底 <InlineMath math="e_i" /> に対し、<InlineMath math="e_i \otimes e_j + e_j \otimes e_i" />（<InlineMath math="i \leq j" />）は <InlineMath math="S^2 V" /> の基底、<InlineMath math="e_i \otimes e_j - e_j \otimes e_i" />（<InlineMath math="i < j" />）は <InlineMath math="\Lambda^2 V" /> の基底になる。個数を数えれば次元が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">このように、1つの表現から次々と新しい表現が作れます。それがどの既約表現を含むかを手早く調べる方法が、次の章の指標です。</p>

            <ContentBox type="remark" title="高次のテンソル積">
                <p>3つ以上のベクトル空間のテンソル積や、<InlineMath math="k" /> 次の対称積と交代積も、同じように定められます。多重線形代数学では、これらを代数としてまとめた、テンソル代数、対称代数、外積代数が扱われます。表現論では、<InlineMath math="V^{\otimes k}" /> に対称群と一般線形群が同時に作用することが重要で、シューア＝ワイルの双対性として知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">テンソル積は次数が掛け算で増えるので、得られる表現は多くの場合可約です。どの既約表現が何回現れるかを調べることは、表現論の中心的な問題の1つです。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="V \otimes W" /> の基底は、基底の元の組 <InlineMath math="e_i \otimes f_j" /> である。</li>
                    <li>群は、テンソル積には因子ごとに、双対には逆元を通して作用する。</li>
                    <li><InlineMath math="\mathrm{Hom}(V, W) \cong V^{*} \otimes W" /> であり、不変な元は絡作用素である。</li>
                    <li><InlineMath math="V \otimes V" /> は、対称積と交代積の直和に分解する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
