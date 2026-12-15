import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProbablePrimeTests() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の章では素数全体の分布を調べました。この章では、与えられた1つの大きな整数が素数かどうかを問題にします。定義どおりに割り算を試すと、数百桁の数では宇宙の年齢をかけても終わりません。素数がもつ性質を利用して、割り算をせずに合成数を見破る方法が必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フェルマー擬素数とカーマイケル数</h2>

            <p className="leading-relaxed">出発点はフェルマーの小定理です。<InlineMath math="n" /> が素数なら、<InlineMath math="n" /> で割れない <InlineMath math="a" /> はすべて <InlineMath math="a^{n-1} \equiv 1 \pmod n" /> を満たします。これが成り立たなければ、<InlineMath math="n" /> は合成数だと分かります。しかし、逆は正しくありません。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (フェルマー擬素数)">
                <p>合成数 <InlineMath math="n" /> が、<InlineMath math="n" /> と互いに素な整数 <InlineMath math="a" /> に対して</p>
                <BlockMath math="a^{n-1} \equiv 1 \pmod n" />
                <p className="mt-2">を満たすとき、<InlineMath math="n" /> を底 <InlineMath math="a" /> の<b>フェルマー擬素数</b>（Fermat pseudoprime）という。<InlineMath math="n" /> と互いに素なすべての <InlineMath math="a" /> でこれを満たす合成数を<b>カーマイケル数</b>（Carmichael number）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (341と561)">
                <p><InlineMath math="341 = 11 \cdot 31" /> は <InlineMath math="2^{340} \equiv 1" /> を満たすので、底 <InlineMath math="2" /> の擬素数である。<InlineMath math="561 = 3 \cdot 11 \cdot 17" /> は、第1章で見たようにカーマイケル数である。</p>
            </ContentBox>

            <p className="leading-relaxed">カーマイケル数は、どの底を使ってもフェルマーの方法では見破れません。どのような数がカーマイケル数になるかは、素因数の条件で判定できます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (コルセルトの判定法)">
                <p>合成数 <InlineMath math="n" /> がカーマイケル数であるための必要十分条件は、<InlineMath math="n" /> が平方因子をもたず、すべての素因数 <InlineMath math="p" /> について <InlineMath math="p - 1" /> が <InlineMath math="n - 1" /> を割り切ることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性を示す。素数冪 <InlineMath math="p^e" /> が <InlineMath math="n" /> をちょうど割るとする。<InlineMath math="p" /> が奇数なら法 <InlineMath math="p^e" /> の原始根 <InlineMath math="g" /> がある（Theorem 1.2-1）。Theorem 1.1-1 により、法 <InlineMath math="p^e" /> で <InlineMath math="g" />、他の素因数の冪で <InlineMath math="1" /> となる <InlineMath math="a" /> がとれ、<InlineMath math="a" /> は <InlineMath math="n" /> と互いに素である。<InlineMath math="a^{n-1} \equiv 1" /> より <InlineMath math="\phi(p^e)" /> は <InlineMath math="n-1" /> を割り切る。<InlineMath math="p \mid n" /> なので <InlineMath math="p \nmid n-1" /> だから <InlineMath math="e = 1" /> で、<InlineMath math="p - 1 \mid n - 1" /> である。</p>
                <p className="mt-2"><InlineMath math="a = -1" /> とすると <InlineMath math="n" /> は奇数であることが分かるので、<InlineMath math="p = 2" /> は現れない。</p>
                <p className="mt-2">十分性を示す。<InlineMath math="a" /> が <InlineMath math="n" /> と互いに素ならば、各素因数 <InlineMath math="p" /> で <InlineMath math="a^{p-1} \equiv 1" /> であり、<InlineMath math="p - 1 \mid n - 1" /> より <InlineMath math="a^{n-1} \equiv 1 \pmod p" /> である。<InlineMath math="n" /> は平方因子をもたないので、法 <InlineMath math="n" /> でも成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">条件は、素因数が分かれば簡単に確かめられます。逆に、条件を満たすように素数を組み合わせれば、カーマイケル数を作ることもできます。先ほどの例で確認します。</p>

            <ContentBox type="example" title="Example 4.1-2 (561の確認)">
                <p><InlineMath math="561 - 1 = 560" /> は <InlineMath math="3 - 1 = 2" />、<InlineMath math="11 - 1 = 10" />、<InlineMath math="17 - 1 = 16" /> のすべてで割り切れる。</p>
            </ContentBox>

            <p className="leading-relaxed">この判定法から、カーマイケル数の素因数は少なくとも3個であることが分かります。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (素因数の個数)">
                <p>カーマイケル数は、3個以上の相異なる素因数をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>合成数で平方因子をもたないので、素因数は2個以上である。<InlineMath math="n = pq" />（<InlineMath math="p < q" />）とする。<InlineMath math="pq - 1 = p (q-1) + p - 1" /> だから、<InlineMath math="q - 1 \mid n - 1" /> より <InlineMath math="q - 1 \mid p - 1" /> となる。これは <InlineMath math="0 < p - 1 < q - 1" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この事実は、フェルマーの条件だけを調べる方法には、どうしても見逃してしまう合成数があることを意味しています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ミラー・ラビン判定法</h2>

            <p className="leading-relaxed">カーマイケル数をも見破るには、フェルマーの条件をより細かく調べます。素数を法とすると、<InlineMath math="x^2 \equiv 1" /> の解は <InlineMath math="\pm 1" /> だけです。この事実を、<InlineMath math="a^{n-1}" /> に至る途中の平方根に適用します。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (強擬素数)">
                <p>奇数 <InlineMath math="n > 2" /> について <InlineMath math="n - 1 = 2^s d" />（<InlineMath math="d" /> は奇数）と書く。整数 <InlineMath math="a" /> が、次のいずれかを満たすとき、<InlineMath math="n" /> は底 <InlineMath math="a" /> の判定を<b>通過する</b>という。</p>
                <p className="mt-2">(1) <InlineMath math="a^d \equiv 1 \pmod n" /></p>
                <p className="mt-2">(2) ある <InlineMath math="0 \leq r < s" /> で <InlineMath math="a^{2^r d} \equiv -1 \pmod n" /></p>
                <p className="mt-2">合成数が底 <InlineMath math="a" /> の判定を通過するとき、底 <InlineMath math="a" /> の<b>強擬素数</b>（strong pseudoprime）といい、その <InlineMath math="a" /> を<b>嘘つき</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (561の判定)">
                <p><InlineMath math="560 = 2^4 \cdot 35" /> である。<InlineMath math="2^{35}, 2^{70}, 2^{140}, 2^{280}" /> は法 <InlineMath math="561" /> で順に <InlineMath math="263, 166, 67, 1" /> となる。<InlineMath math="1" /> の平方根として <InlineMath math="\pm 1" /> でない <InlineMath math="67" /> が現れるので、<InlineMath math="561" /> は合成数である。</p>
            </ContentBox>

            <p className="leading-relaxed">素数は必ず判定を通過し、合成数はほとんどの底で通過しません。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (素数の通過)">
                <p><InlineMath math="p" /> が奇素数で <InlineMath math="p \nmid a" /> ならば、<InlineMath math="p" /> は底 <InlineMath math="a" /> の判定を通過する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a^{2^s d} = a^{p-1} \equiv 1" /> である。<InlineMath math="a^d \not\equiv 1" /> ならば、<InlineMath math="a^{2^r d} \not\equiv 1" /> となる最大の <InlineMath math="r < s" /> をとる。その2乗は <InlineMath math="1" /> で、素数を法とする <InlineMath math="1" /> の平方根は <InlineMath math="\pm 1" /> だから、<InlineMath math="a^{2^r d} \equiv -1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">素数であれば、途中の平方根はかならず 1 かマイナス 1 になります。したがって、判定を通過しないことは、合成数であることの確実な証拠です。素数の側では、条件がどのように満たされるのかを見ます。</p>

            <ContentBox type="example" title="Example 4.1-4 (素数13の場合)">
                <p><InlineMath math="13 - 1 = 4 \cdot 3" /> で、<InlineMath math="a = 2" /> では <InlineMath math="2^3 = 8" />、<InlineMath math="2^6 = 64 \equiv -1 \pmod{13}" /> である。条件 (2) を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理が、この方法の信頼性を保証します。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (ラビンの定理)">
                <p><InlineMath math="n > 9" /> を奇数の合成数とする。<InlineMath math="1 \leq a < n" /> の嘘つきの個数は <InlineMath math="\phi(n)/4" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>嘘つきは <InlineMath math="a^{n-1} \equiv 1" /> を満たすので、<InlineMath math="n" /> と互いに素である。<InlineMath math="G = (\mathbb{Z}/n\mathbb{Z})^{\times}" /> とする。<InlineMath math="n = p^e" />（<InlineMath math="e \geq 2" />）のとき、<InlineMath math="G" /> は巡回群で、<InlineMath math="a^{n-1} = 1" /> の解は <InlineMath math="\gcd(n-1, \phi(n)) = p - 1" /> 個である。<InlineMath math="p^{e-1} \geq 4" /> だから、これは <InlineMath math="\phi(n)/4" /> 以下である。</p>
                <p className="mt-2"><InlineMath math="n" /> が相異なる素因数を <InlineMath math="\omega \geq 2" /> 個もつとする。<InlineMath math="b^{2^j} \equiv -1" /> となる <InlineMath math="b" /> がある最大の <InlineMath math="j" /> をとる（<InlineMath math="b = -1" /> より <InlineMath math="j \geq 0" />）。<InlineMath math="m = 2^j d" /> とし</p>
                <BlockMath math="B = \{ a \in G \mid a^m = \pm 1 \}" />
                <p className="mt-2">とする。<InlineMath math="a^{2^r d} \equiv -1" /> ならば <InlineMath math="r \leq j" /> なので、嘘つきはすべて <InlineMath math="B" /> に属する。各素数冪を法として <InlineMath math="a^m \equiv \pm 1" /> となる <InlineMath math="a" /> の群を <InlineMath math="K" /> とする。<InlineMath math="b^{d}" /> は奇数乗だから、<InlineMath math="b^{2^j d} \equiv -1" /> である。中国剰余定理で各成分の符号を自由に選べるので、<InlineMath math="[K : B] = 2^{\omega - 1}" /> である。また <InlineMath math="K \subset M = \{ a \mid a^{n-1} = 1 \}" /> である。</p>
                <p className="mt-2"><InlineMath math="\omega \geq 3" /> なら <InlineMath math="[K:B] \geq 4" /> である。<InlineMath math="\omega = 2" /> なら Proposition 4.1-1 より <InlineMath math="n" /> はカーマイケル数でないので <InlineMath math="[G : M] \geq 2" />、<InlineMath math="[K : B] = 2" /> である。いずれも <InlineMath math="[G : B] \geq 4" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の証明は、嘘つきの集合を、より大きくて構造の分かる部分群の中に閉じ込めるものでした。部分群の大きさは全体の約数なので、真に小さければ半分以下、2段階あれば4分の1以下になります。上界が最良であることを、小さい例で確かめます。</p>

            <ContentBox type="example" title="Example 4.1-5 (91の嘘つき)">
                <p><InlineMath math="n = 91 = 7 \cdot 13" /> では <InlineMath math="\phi(91) = 72" /> で、実際に数えると嘘つきは <InlineMath math="18" /> 個である。定理の上界と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">底を独立に <InlineMath math="k" /> 回無作為に選ぶと、合成数がすべて通過する確率は <InlineMath math="4^{-k}" /> 以下です。<InlineMath math="k = 40" /> とすれば、実用上は誤りが起こらないと考えてよい大きさになります。</p>

            <ContentBox type="remark" title="決定的な版">
                <p>ミラーは、一般リーマン予想を仮定すると、<InlineMath math="2 (\log n)^2" /> 以下の底を調べるだけで、決定的に判定できることを示しました。ラビンはこれを、仮定なしの確率的な方法に改めました。</p>
            </ContentBox>

            <p className="leading-relaxed">確率的な判定法は、誤りの可能性を完全になくすことはできませんが、いくらでも小さくできます。次の節では、誤りがまったくない決定的な方法を扱います。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>カーマイケル数は、平方因子がなく、<InlineMath math="p - 1 \mid n - 1" /> を満たす合成数である。</li>
                    <li>ミラー・ラビン判定は、<InlineMath math="1" /> の非自明な平方根を見つけて合成数を見破る。</li>
                    <li>合成数の嘘つきは <InlineMath math="\phi(n)/4" /> 個以下である（Theorem 4.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
