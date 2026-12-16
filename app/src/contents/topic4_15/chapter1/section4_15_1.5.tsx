import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_1_5() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでは、表現を「群の準同型」として扱ってきました。群の元の線形結合も作用させられると考えると、表現は、1つの代数の上の加群になります。この見方をとると、環論の構造定理が使えるようになり、既約表現がいくつあるか、どんな次数をもつか、という全体像が一度に分かります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">群環と加群</h2>

            <p className="leading-relaxed">群環 <InlineMath math="\mathbb{C}[G]" /> は、<InlineMath math="G" /> の元を基底とし、群の積を線形に延長して積を定めた代数です（3-9 環論 の Definition 12.5-1）。表現と <InlineMath math="\mathbb{C}[G]" />-加群は同じものであり、部分表現は部分加群に対応します（3-9 環論 の Proposition 12.5-1）。この対応は、写像についても成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 1.5-1 (絡作用素と加群の準同型)">
                <p><InlineMath math="V, W" /> を <InlineMath math="G" /> の表現とする。線形写像 <InlineMath math="T : V \to W" /> が絡作用素であることと、<InlineMath math="\mathbb{C}[G]" />-加群の準同型であることは同値である。特に、2つの表現が同値であることは、加群として同型であることと同じである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>加群の準同型は、とくに <InlineMath math="a = g" /> に対して <InlineMath math="T(gv) = g T(v)" /> を満たすから絡作用素である。逆に <InlineMath math="T" /> が絡作用素ならば、<InlineMath math="\displaystyle a = \sum_g a_g g" /> に対して</p>
                <BlockMath math="T(av) = \sum_g a_g T(gv) = a \, T(v)" />
                <p className="mt-2">となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も簡単な場合として、巡回群の群環を具体的に分解してみます。</p>

            <ContentBox type="example" title="Example 1.5-1 (巡回群の群環のべき等元)">
                <p><InlineMath math="C_n = \langle r \rangle" />、<InlineMath math="\omega = e^{2\pi i / n}" /> とし</p>
                <BlockMath math="p_k = \frac{1}{n} \sum_{j=0}^{n-1} \omega^{-jk} r^j" />
                <p className="mt-2">とおく。<InlineMath math="r p_k = \omega^k p_k" /> であり、<InlineMath math="p_0 + \cdots + p_{n-1} = e" /> である。したがって <InlineMath math="\mathbb{C}[C_n]" /> は、<InlineMath math="r" /> が <InlineMath math="\omega^k" /> 倍で作用する直線 <InlineMath math="\mathbb{C} p_k" /> の直和になる。</p>
            </ContentBox>

            <p className="leading-relaxed">この計算は、正則表現の中に、<InlineMath math="C_n" /> のすべての既約表現が1回ずつ現れることを示しています。一般の群でも、正則表現はすべての既約表現を含みます。ただし、回数は次数と一致します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則表現の分解</h2>

            <p className="leading-relaxed">群環は、行列環の直積と同型になります（3-9 環論 の Corollary 12.5-1）。この事実から、既約表現の全体像が読み取れます。</p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (群環の分解)">
                <p><InlineMath math="G" /> の既約表現の同値類は有限個である。その代表を <InlineMath math="V_1, \ldots, V_s" />、次数を <InlineMath math="d_i = \dim V_i" /> とする。このとき、<InlineMath math="a \in \mathbb{C}[G]" /> を各 <InlineMath math="V_i" /> への作用に移す写像は、代数の同型</p>
                <BlockMath math="\mathbb{C}[G] \cong \mathrm{End}(V_1) \times \cdots \times \mathrm{End}(V_s)" />
                <p className="mt-2">を与える。特に次が成り立つ。</p>
                <BlockMath math="d_1^2 + d_2^2 + \cdots + d_s^2 = |G|" />
                <p className="mt-2">また正則表現は、各 <InlineMath math="V_i" /> の <InlineMath math="d_i" /> 個の直和と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>3-9 環論 の Corollary 12.5-1 により <InlineMath math="\mathbb{C}[G] \cong M_{n_1}(\mathbb{C}) \times \cdots \times M_{n_t}(\mathbb{C})" /> である。第 <InlineMath math="i" /> 成分が列ベクトルに働く加群 <InlineMath math="U_i = \mathbb{C}^{n_i}" /> は単純で、互いに同型でない（第 <InlineMath math="i" /> 成分の単位元が恒等写像になるのは <InlineMath math="U_i" /> だけである）。右辺の左正則加群は、各 <InlineMath math="U_i" /> の <InlineMath math="n_i" /> 個の直和である。</p>
                <p className="mt-2">任意の単純加群 <InlineMath math="U" /> は、<InlineMath math="u \neq 0" /> をとった全射 <InlineMath math="a \mapsto au" /> により、左正則加群の商になる。直和成分のどれかへの制限が <InlineMath math="0" /> でないので、シューアの補題から <InlineMath math="U \cong U_i" /> である。</p>
                <p className="mt-2">よって <InlineMath math="t = s" /> であり、番号を付け直せば <InlineMath math="V_i \cong U_i" />、<InlineMath math="n_i = d_i" /> となる。同型の形、次数の式、正則表現の分解がすべて従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次数の2乗の和が群の位数になる、という式は、既約表現の一覧が完成したかどうかを判定するのに使えます。</p>

            <ContentBox type="example" title="Example 1.5-2 (3次対称群の既約表現の一覧)">
                <p><InlineMath math="S_3" /> には、自明表現、符号表現、2 次の既約表現 <InlineMath math="W" /> がある。次数の2乗の和は</p>
                <BlockMath math="1^2 + 1^2 + 2^2 = 6 = |S_3|" />
                <p className="mt-2">だから、既約表現はこの3つで尽くされる。</p>
            </ContentBox>

            <p className="leading-relaxed">既約表現が何個あるかも、群の内部の情報から分かります。群環の中心を2通りに計算するのです。</p>

            <ContentBox type="proposition" title="Proposition 1.5-2 (中心と共役類)">
                <p><InlineMath math="G" /> の共役類を <InlineMath math="C_1, \ldots, C_r" /> とし、<InlineMath math="\displaystyle z_j = \sum_{g \in C_j} g" />（類和）とする。</p>
                <p className="mt-2">(1) <InlineMath math="z_1, \ldots, z_r" /> は <InlineMath math="\mathbb{C}[G]" /> の中心の基底である。</p>
                <p className="mt-2">(2) 既約表現の同値類の個数 <InlineMath math="s" /> は、共役類の個数 <InlineMath math="r" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle a = \sum_g a_g g" /> が中心に入ることは、すべての <InlineMath math="h" /> で <InlineMath math="h a h^{-1} = a" /> となること、すなわち <InlineMath math="a_g" /> が共役類上で一定であることと同値である。よって類和が基底になる。</p>
                <p className="mt-2">(2) 行列環の中心はスカラー行列だけだから、Theorem 1.5-1 の右辺の中心は <InlineMath math="s" /> 次元である。(1) と比べて <InlineMath math="s = r" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対称群の場合に、2通りの数え方が一致することを確かめます。</p>

            <ContentBox type="example" title="Example 1.5-3 (3次対称群の中心)">
                <p><InlineMath math="S_3" /> の共役類は、単位元、3つの互換、2つの3次巡回置換の3つである。中心は3次元であり、既約表現が3個であることと合っている。互換の類和は、自明表現では <InlineMath math="3" />、符号表現では <InlineMath math="-3" />、<InlineMath math="W" /> では <InlineMath math="0" /> 倍として働く。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、表現を既約表現に分解できることと、既約表現の個数と次数の制約を得ました。次の章では、表現を1つの関数で表す指標を導入し、分解を実際に計算します。</p>

            <ContentBox type="remark" title="群環は群を決定しない">
                <p>Theorem 1.5-1 から、位数 <InlineMath math="n" /> の可換群の群環は、すべて <InlineMath math="\mathbb{C}^n" /> と同型です。位数 <InlineMath math="4" /> の巡回群とクラインの四元群は、群としては異なりますが、複素数上の群環は代数として区別できません。係数を整数にすると、区別できる情報が増えます。</p>
            </ContentBox>

            <p className="leading-relaxed">中心の次元を使う議論は、既約表現を1つも具体的に作らずに、その個数を言い当てている点が強力です。一方で、共役類と既約表現の間に自然な1対1対応があるわけではありません。対称群では特別にそのような対応があり、ヤング図形を使って記述できます。</p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>表現は <InlineMath math="\mathbb{C}[G]" />-加群であり、絡作用素は加群の準同型である。</li>
                    <li>群環は、既約表現の自己準同型環の直積と同型である（Theorem 1.5-1）。</li>
                    <li>既約表現の次数の2乗の和は、群の位数に等しい。</li>
                    <li>既約表現の個数は、共役類の個数に等しい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
