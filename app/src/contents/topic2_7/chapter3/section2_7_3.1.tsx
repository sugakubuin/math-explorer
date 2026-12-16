import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrimeDefinitionAndBasicProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 2 までは、二つの整数の関係を最大公約数を通して調べてきました。Chapter 3 では、整数を「それ以上分解できない部品」に分けて考えます。その部品が素数です。本節では素数と合成数を定義し、素数がもつ最も重要な性質、すなわち積を割り切るならどちらかの因数を割り切るという性質を、ユークリッドの補題から導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素数と合成数</h2>

            <p>
                <InlineMath math="12 = 2 \times 6 = 2 \times 2 \times 3" /> のように、整数は小さな整数の積に分解できることがあります。分解をくり返していくと、最後にはこれ以上分解できない数にたどり着きます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (素数)">
                <p><InlineMath math="2" /> 以上の整数 <InlineMath math="p" /> で、正の約数が <InlineMath math="1" /> と <InlineMath math="p" /> だけであるものを<b>素数（prime number）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (素数の列挙)">
                <p>(1) <InlineMath math="30" /> 以下の素数は <InlineMath math="2, 3, 5, 7, 11, 13, 17, 19, 23, 29" /> の <InlineMath math="10" /> 個である。例えば <InlineMath math="29" /> の正の約数を <InlineMath math="1" /> から <InlineMath math="29" /> まで調べると <InlineMath math="1" /> と <InlineMath math="29" /> だけである。</p>
                <p className="mt-2">(2) <InlineMath math="2" /> は偶数で唯一の素数である。<InlineMath math="4" /> 以上の偶数は <InlineMath math="2" /> を約数にもつからである。</p>
                <p className="mt-2">(3) <InlineMath math="1" /> は <InlineMath math="2" /> 以上という条件をみたさないので素数ではない。</p>

            </ContentBox>

            <p>
                <InlineMath math="1" /> を素数に含めない理由は、次節の素因数分解の一意性にあります。<InlineMath math="1" /> を素数とすると <InlineMath math="6 = 2 \times 3 = 1 \times 2 \times 3" /> のように分解が一通りに決まらなくなるからです。素数でない <InlineMath math="2" /> 以上の整数にも名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-2 (合成数)">
                <p><InlineMath math="2" /> 以上の整数で素数でないものを<b>合成数（composite number）</b>という。すなわち <InlineMath math="n \geq 2" /> が合成数であるとは、<InlineMath math="1 < a < n" /> をみたす約数 <InlineMath math="a" /> をもつことである。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (合成数の確認)">
                <p><InlineMath math="4 = 2 \times 2" />、<InlineMath math="15 = 3 \times 5" />、<InlineMath math="91 = 7 \times 13" /> はいずれも合成数である。特に <InlineMath math="91" /> は一見素数に見えるが、<InlineMath math="7" /> で割り切れる。<InlineMath math="2" /> 以上の整数は、素数か合成数のどちらか一方にちょうど分類され、<InlineMath math="1" /> はどちらでもない。</p>

            </ContentBox>

            <p>
                合成数は <InlineMath math="1" /> より大きく自分より小さい約数をもちます。その中で最小のものを考えると、必ず素数になります。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (素因数の存在)">
                <p><InlineMath math="n \geq 2" /> を整数とする。<InlineMath math="n" /> の正の約数のうち <InlineMath math="1" /> より大きい最小のものは素数である。特に、<InlineMath math="2" /> 以上の整数は素数の約数（<b>素因数</b>）をもつ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> 自身が <InlineMath math="1" /> より大きい約数なので、<InlineMath math="1" /> より大きい正の約数の集合は空でなく、最小元 <InlineMath math="p" /> が存在する。<InlineMath math="p" /> が素数でないと仮定すると、<InlineMath math="p" /> は合成数なので <InlineMath math="1 < a < p" /> をみたす約数 <InlineMath math="a" /> をもつ。<InlineMath math="a \mid p" /> かつ <InlineMath math="p \mid n" /> なので、Proposition 1.1-1 より <InlineMath math="a \mid n" /> である。すると <InlineMath math="a" /> は <InlineMath math="1" /> より大きい <InlineMath math="n" /> の約数で <InlineMath math="p" /> より小さく、<InlineMath math="p" /> の最小性に反する。よって <InlineMath math="p" /> は素数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                最小の約数を見つけるには、<InlineMath math="2, 3, 4, \ldots" /> と順に割ってみればよく、最初に割り切れた数が素数になります。
            </p>

            <ContentBox type="example" title="Example 3.1-3 (最小の約数)">
                <p>(1) <InlineMath math="91" /> を <InlineMath math="2, 3, 4, 5, 6" /> で割ると割り切れず、<InlineMath math="7" /> で初めて割り切れる（<InlineMath math="91 = 7 \times 13" />）。Proposition 3.1-1 のとおり <InlineMath math="7" /> は素数である。</p>
                <p className="mt-2">(2) <InlineMath math="221" /> を <InlineMath math="2" /> から順に割ると、<InlineMath math="13" /> で初めて割り切れる（<InlineMath math="221 = 13 \times 17" />）。<InlineMath math="13" /> は素数である。</p>

            </ContentBox>

            <p>
                素数かどうかを判定するには、どこまで割ってみればよいでしょうか。次の命題は、<InlineMath math="\sqrt{n}" /> まで調べれば十分であることを示します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (合成数の小さな素因数)">
                <p>合成数 <InlineMath math="n" /> は <InlineMath math="\sqrt{n}" /> 以下の素因数をもつ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> は合成数なので <InlineMath math="n = ab" />、<InlineMath math="1 < a < n" /> と書け、このとき <InlineMath math="1 < b < n" /> でもある。必要なら <InlineMath math="a" /> と <InlineMath math="b" /> を入れ替えて <InlineMath math="a \leq b" /> とすると、<InlineMath math="a^2 \leq ab = n" /> なので <InlineMath math="a \leq \sqrt{n}" /> である。Proposition 3.1-1 より <InlineMath math="a" /> は素因数 <InlineMath math="p" /> をもち、<InlineMath math="p \leq a \leq \sqrt{n}" /> である。Proposition 1.1-1 より <InlineMath math="p \mid n" /> なので、<InlineMath math="p" /> は <InlineMath math="n" /> の <InlineMath math="\sqrt{n}" /> 以下の素因数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                対偶をとると、「<InlineMath math="\sqrt{n}" /> 以下のどの素数でも割り切れなければ <InlineMath math="n" /> は素数」となります。これが手計算での素数判定の基本です。
            </p>

            <ContentBox type="example" title="Example 3.1-4 (素数判定)">
                <p><InlineMath math="97" /> が素数かどうか判定する。<InlineMath math="\sqrt{97} < 10" /> なので、<InlineMath math="10" /> 未満の素数 <InlineMath math="2, 3, 5, 7" /> で割ればよい。<InlineMath math="97 = 2 \times 48 + 1" />、<InlineMath math="97 = 3 \times 32 + 1" />、<InlineMath math="97 = 5 \times 19 + 2" />、<InlineMath math="97 = 7 \times 13 + 6" /> でいずれも割り切れないので、Proposition 3.1-2 より <InlineMath math="97" /> は合成数でなく、素数である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素数が積を割り切る性質</h2>

            <p>
                素数の定義は「約数が少ない」という性質でした。ここから、ユークリッドの補題を使って、積に関するまったく別の性質が導かれます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (素数が積を割り切る性質)">
                <p><InlineMath math="p" /> を素数、<InlineMath math="a, b" /> を整数とする。<InlineMath math="p \mid ab" /> ならば <InlineMath math="p \mid a" /> または <InlineMath math="p \mid b" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gcd(p, a)" /> は <InlineMath math="p" /> の正の約数なので、<InlineMath math="1" /> か <InlineMath math="p" /> のどちらかである。</p>
                <p className="mt-2"><InlineMath math="\gcd(p, a) = p" /> のときは <InlineMath math="p \mid a" /> である。</p>
                <p className="mt-2"><InlineMath math="\gcd(p, a) = 1" /> のときは、<InlineMath math="p \mid ab" /> とユークリッドの補題（Proposition 2.4-1）より <InlineMath math="p \mid b" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                帰納法を使うと、因数が3個以上の場合にも拡張できます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (多くの因数の積)">
                <p><InlineMath math="p" /> を素数とする。<InlineMath math="p" /> が整数の積 <InlineMath math="a_1 a_2 \cdots a_n" /> を割り切るならば、ある <InlineMath math="i" /> について <InlineMath math="p \mid a_i" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 1" /> のときは明らかに成り立つ（<InlineMath math="p \mid a_1" /> そのものである）。<InlineMath math="n \geq 2" /> とし、<InlineMath math="n - 1" /> 個の場合に成り立つとする。<InlineMath math="a_1 \cdots a_n = (a_1 \cdots a_{n-1}) \cdot a_n" /> なので、Theorem 3.1-1 より <InlineMath math="p \mid a_1 \cdots a_{n-1}" /> または <InlineMath math="p \mid a_n" /> である。前者なら帰納法の仮定より、ある <InlineMath math="i \leq n - 1" /> について <InlineMath math="p \mid a_i" /> である。どちらの場合も主張が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                素数でない数では、この性質が成り立たないことを確かめます。
            </p>

            <ContentBox type="example" title="Example 3.1-5 (素数と合成数の違い)">
                <p>(1) <InlineMath math="3 \times 14 = 42" /> は <InlineMath math="7" /> で割り切れ、<InlineMath math="7 \nmid 3" /> なので、Theorem 3.1-1 より <InlineMath math="7 \mid 14" /> である。</p>
                <p className="mt-2">(2) 合成数 <InlineMath math="6" /> について、<InlineMath math="6 \mid 2 \times 3" /> であるが <InlineMath math="6 \nmid 2" /> かつ <InlineMath math="6 \nmid 3" /> である。合成数 <InlineMath math="6 = 2 \times 3" /> の因数が、積の二つの因数に分かれてしまうからである。</p>

            </ContentBox>

            <p>
                素数の定義と Theorem 3.1-1 は、一見まったく違う性質です。この二つの関係について補足します。
            </p>

            <ContentBox type="remark" title="素数の2つの特徴づけ">
                <p>素数は「<InlineMath math="1" /> と自分以外に約数がない」という分解できなさで定義しましたが、Theorem 3.1-1 は「積を割り切るならどちらかの因数を割り切る」という別の性質を述べています。逆に、後者の性質をもつ <InlineMath math="2" /> 以上の整数は素数です（<InlineMath math="p = ab" /> なら <InlineMath math="p \mid a" /> または <InlineMath math="p \mid b" /> となり、どちらかが <InlineMath math="p" /> 以上になります）。整数ではこの二つが一致しますが、もっと一般の数の体系では一致しないことがあります。例えば <InlineMath math="a + b\sqrt{-5}" />（<InlineMath math="a, b" /> は整数）の形の数の世界では <InlineMath math="6 = 2 \times 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})" /> となり、<InlineMath math="2" /> は分解できないのに積を割り切る性質をもちません。この二つの概念は環論で既約元と素元として区別されます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「素数の定義と基本性質」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「算術の基本定理」を扱います。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="2" /> 以上で正の約数が <InlineMath math="1" /> と自分だけの整数を素数、<InlineMath math="2" /> 以上で素数でない整数を合成数という。</li>
                    <li><InlineMath math="2" /> 以上の整数の <InlineMath math="1" /> より大きい最小の約数は素数であり（Proposition 3.1-1）、合成数 <InlineMath math="n" /> は <InlineMath math="\sqrt{n}" /> 以下の素因数をもつ（Proposition 3.1-2）。</li>
                    <li>素数 <InlineMath math="p" /> が積 <InlineMath math="ab" /> を割り切るなら <InlineMath math="p \mid a" /> または <InlineMath math="p \mid b" /> であり（Theorem 3.1-1）、因数が多い場合も同様である（Corollary 3.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
