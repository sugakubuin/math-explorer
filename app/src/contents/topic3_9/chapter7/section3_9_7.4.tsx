import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExistenceOfGCD() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                PID では最大公約数がイデアルの和として得られました（Proposition 6.1-2）。PID でない UFD でも、素因数分解を使えば最大公約数を構成できます。整数で <InlineMath math="\gcd(12, 18)" /> を素因数の指数の最小値として求める方法と同じです。この節では UFD における最大公約数と最小公倍数の存在を示し、ベズーの等式との違いを確認します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">UFD の最大公約数と最小公倍数</h2>

            <p className="leading-relaxed">
                UFD <InlineMath math="D" /> の既約元を同伴類ごとに 1 つずつ選んだ代表系を <InlineMath math="\mathcal{P}" /> とします。<InlineMath math="0" /> でない元 <InlineMath math="a" /> は、単元 <InlineMath math="u" /> と、有限個を除いて <InlineMath math="0" /> の非負整数 <InlineMath math="e_p(a)" /> を用いて</p>
            <BlockMath math="a = u \prod_{p \in \mathcal{P}} p^{e_p(a)}" />
            <p className="leading-relaxed">
                とただ 1 通りに書けます。<InlineMath math="e_p(a)" /> を <InlineMath math="a" /> の <InlineMath math="p" /> 進指数と呼ぶことにします。一意性から、<InlineMath math="a \mid b" /> であることは、すべての <InlineMath math="p" /> について <InlineMath math="e_p(a) \leq e_p(b)" /> となることと同値です（<InlineMath math="b = ac" /> なら <InlineMath math="e_p(b) = e_p(a) + e_p(c)" /> だからです）。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (UFD の最大公約数)">
                <p>UFD <InlineMath math="D" /> の <InlineMath math="0" /> でない元 <InlineMath math="a, b" /> について、</p>
                <BlockMath math="d = \prod_{p \in \mathcal{P}} p^{\min(e_p(a),\, e_p(b))}" />
                <p>は <InlineMath math="a, b" /> の最大公約数である。特に UFD では任意の 2 元の最大公約数が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>すべての <InlineMath math="p" /> について <InlineMath math="e_p(d) \leq e_p(a)" />、<InlineMath math="e_p(d) \leq e_p(b)" /> なので、<InlineMath math="d \mid a" />、<InlineMath math="d \mid b" /> である。<InlineMath math="c" /> を公約数とすると、<InlineMath math="e_p(c) \leq e_p(a)" /> かつ <InlineMath math="e_p(c) \leq e_p(b)" /> なので <InlineMath math="e_p(c) \leq \min(e_p(a), e_p(b)) = e_p(d)" /> であり、<InlineMath math="c \mid d" /> である。<InlineMath math="a" /> または <InlineMath math="b" /> が <InlineMath math="0" /> の場合は、もう一方が最大公約数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}[x]" /> は第 8 章で UFD であることを示します（Theorem 8.3-1）。ここではそれを先取りして、最大公約数を計算してみます。
            </p>

            <ContentBox type="example" title={<span>Example 7.4-1 (<InlineMath math="\mathbb{Z}[x]" /> での最大公約数)</span>}>
                <p><InlineMath math="\mathbb{Z}[x]" /> で <InlineMath math="a = 2x + 2 = 2(x + 1)" />、<InlineMath math="b = x^2 - 1 = (x - 1)(x + 1)" /> とする。<InlineMath math="2" />、<InlineMath math="x + 1" />、<InlineMath math="x - 1" /> は既約元なので、共通の既約因子は <InlineMath math="x + 1" /> だけであり</p>
                <BlockMath math="\gcd(2x + 2, x^2 - 1) = x + 1" />
                <p>である。<InlineMath math="\mathbb{Q}[x]" /> で考えると <InlineMath math="2" /> は単元なので、やはり <InlineMath math="\gcd = x + 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最大公約数と対になる概念が最小公倍数です。
            </p>

            <ContentBox type="definition" title="Definition 7.4-1 (最小公倍数)">
                <p>整域 <InlineMath math="D" /> の元 <InlineMath math="a, b" /> について、<InlineMath math="m \in D" /> が <InlineMath math="a \mid m" />、<InlineMath math="b \mid m" /> を満たし、<InlineMath math="a, b" /> の任意の公倍数 <InlineMath math="n" /> について <InlineMath math="m \mid n" /> となるとき、<InlineMath math="m" /> を <InlineMath math="a, b" /> の<b>最小公倍数</b>（least common multiple）といい、<InlineMath math="\mathrm{lcm}(a, b)" /> と書く。最小公倍数も同伴を除いて一意である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-2 (整数の最小公倍数)">
                <p><InlineMath math="12 = 2^2 \cdot 3" />、<InlineMath math="18 = 2 \cdot 3^2" /> なので、指数の最大値をとって <InlineMath math="\mathrm{lcm}(12, 18) = 2^2 \cdot 3^2 = 36" /> である。また <InlineMath math="\gcd(12, 18) = 2 \cdot 3 = 6" /> であり、</p>
                <BlockMath math="\gcd(12, 18) \cdot \mathrm{lcm}(12, 18) = 6 \cdot 36 = 216 = 12 \cdot 18" />
                <p>が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後の等式は、UFD で一般に成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (最大公約数と最小公倍数の積)">
                <p>UFD <InlineMath math="D" /> の <InlineMath math="0" /> でない元 <InlineMath math="a, b" /> について、<InlineMath math="\displaystyle m = \prod_p p^{\max(e_p(a), e_p(b))}" /> は最小公倍数であり、</p>
                <BlockMath math="\gcd(a, b)\, \mathrm{lcm}(a, b) \sim ab" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m" /> が最小公倍数であることは、Theorem 7.4-1 の証明で <InlineMath math="\min" /> と <InlineMath math="\max" />、不等号の向きを入れ替えれば示せる。<InlineMath math="\min(s, t) + \max(s, t) = s + t" /> なので、各 <InlineMath math="p" /> について <InlineMath math="\gcd(a, b)\,\mathrm{lcm}(a, b)" /> と <InlineMath math="ab" /> の <InlineMath math="p" /> 進指数は等しい。分解の一意性より、両者は単元倍を除いて等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベズーの等式との比較</h2>

            <p className="leading-relaxed">
                PID では、ユークリッドの補題をベズーの等式から導きました（Proposition 6.4-1）。UFD ではベズーの等式は使えませんが、素因数分解から同じ結論が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.4-2 (UFD のユークリッドの補題)">
                <p>UFD <InlineMath math="D" /> の元 <InlineMath math="a, b, c" /> について、<InlineMath math="a, b" /> が互いに素で <InlineMath math="a \mid bc" /> ならば <InlineMath math="a \mid c" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = 0" /> なら <InlineMath math="bc = 0" /> で、<InlineMath math="\gcd(0, b) = b" /> が単元なので <InlineMath math="c = 0" /> となり成り立つ。<InlineMath math="b = 0" /> なら <InlineMath math="a" /> は単元で明らかである。<InlineMath math="c = 0" /> も明らかなので、すべて <InlineMath math="0" /> でないとする。互いに素なので、各 <InlineMath math="p" /> について <InlineMath math="\min(e_p(a), e_p(b)) = 0" /> である。<InlineMath math="e_p(a) > 0" /> となる <InlineMath math="p" /> では <InlineMath math="e_p(b) = 0" /> なので、<InlineMath math="a \mid bc" /> より</p>
                <BlockMath math="e_p(a) \leq e_p(bc) = e_p(b) + e_p(c) = e_p(c)" />
                <p>である。<InlineMath math="e_p(a) = 0" /> の <InlineMath math="p" /> では明らかに <InlineMath math="e_p(a) \leq e_p(c)" /> なので、<InlineMath math="a \mid c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                一方、ベズーの等式そのものは UFD では成り立ちません。
            </p>

            <ContentBox type="example" title="Example 7.4-3 (ベズーの等式が成り立たない UFD)">
                <p><InlineMath math="\mathbb{Z}[x]" /> で <InlineMath math="2" /> と <InlineMath math="x" /> は異なる既約元なので、<InlineMath math="\gcd(2, x) = 1" /> である。しかし Example 6.4-5 で見たように、<InlineMath math="2u + xv = 1" /> となる <InlineMath math="u, v \in \mathbb{Z}[x]" /> は存在しない。最大公約数の存在とベズーの等式は別の性質であり、後者は PID 特有の性質である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最大公約数に関する性質で整域を分類する考え方もあります。
            </p>

            <ContentBox type="remark" title="gcd 整域とベズー整域">
                <p>任意の 2 元の最大公約数が存在する整域を gcd 整域、任意の有限生成イデアルが主イデアルである整域（ベズーの等式が成り立つ整域）をベズー整域といいます。UFD は gcd 整域であり、PID はベズー整域です。ベズー整域で主イデアルの昇鎖が止まれば PID になることが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>UFD では、<InlineMath math="a \mid b" /> はすべての既約元 <InlineMath math="p" /> について指数 <InlineMath math="e_p(a) \leq e_p(b)" /> となることと同値である。</li>
                    <li>最大公約数は指数の最小値、最小公倍数は指数の最大値で与えられ、<InlineMath math="\gcd \cdot \mathrm{lcm} \sim ab" /> である。</li>
                    <li>UFD でもユークリッドの補題は成り立つ。</li>
                    <li>ベズーの等式は UFD では一般に成り立たない（<InlineMath math="\mathbb{Z}[x]" /> の <InlineMath math="2, x" />）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
