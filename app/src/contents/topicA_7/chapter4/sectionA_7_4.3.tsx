import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RsaSecurityFoundation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">RSA 暗号は、なぜ安全だと考えられているのでしょうか。公開鍵 <InlineMath math="(N, e)" /> と暗号文 <InlineMath math="c" /> から、平文 <InlineMath math="m" /> を求めるには、<InlineMath math="N" /> の素因数分解が要りそうです。しかし、「素因数分解が難しい」ことと、「RSA 暗号が安全である」ことは、同じではありません。前者から後者を導くには、間に、いくつかの問題の関係を整理する必要があります。</p>

            <p className="leading-relaxed">この節では、素因数分解問題と RSA 問題を定義して、その関係を調べます。さらに、前の節の構成のまま（パディングなし）の RSA 暗号が、具体的にどのような攻撃を受けるかを見て、乱数を加えるパディングの必要性を確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素因数分解問題と RSA 問題</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (素因数分解問題と RSA 問題)">
                <p>(1) <b>素因数分解問題（factoring problem）</b>：2 つの <InlineMath math="n" /> ビットの異なる素数 <InlineMath math="p, q" /> の積 <InlineMath math="N = pq" /> が与えられたとき、<InlineMath math="p" /> と <InlineMath math="q" /> を求める。</p>
                <p>(2) <b>RSA 問題（RSA problem）</b>：<InlineMath math="N = pq" />、<InlineMath math="\gcd(e, \varphi(N)) = 1" /> を満たす <InlineMath math="e" />、そして一様なランダムな <InlineMath math="c \in \mathbb{Z}_N^{\times}" /> が与えられたとき、<InlineMath math="x^e \equiv c \pmod N" /> を満たす <InlineMath math="x" /> を求める。</p>
                <p>どの PPT のアルゴリズムも、確率が無視できない成功をしないとき、その問題は<b>困難</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (試し割りと、実際の分解の記録)">
                <p><InlineMath math="N = 3233" /> を、小さい素数から順に割る試し割りで分解する。<InlineMath math="2, 3, 5, \ldots, 47" /> のどれでも割り切れず、<InlineMath math="53" /> で割り切れて <InlineMath math="3233 = 53 \times 61" /> が得られる。</p>
                <p className="mt-2">試し割りは、<InlineMath math="\sqrt{N}" /> 程度の回数の計算が必要で、<InlineMath math="N" /> が <InlineMath math="n" /> ビットなら、<InlineMath math="2^{n/2}" /> に比例する。もっと速い方法（数体ふるい法）もあるが、それでも指数関数に近い時間がかかる。実際の記録として、829 ビットの数 RSA-250 が、2020 年に、大規模な計算によって分解された。現在、RSA に推奨される 2048 ビットの数は、まだ分解されていない。</p>
            </ContentBox>

            <p className="leading-relaxed">RSA 問題は、公開鍵と暗号文から平文を求める問題そのものです。素因数分解ができれば、RSA 問題が解けることは、明らかです。逆に、秘密鍵 <InlineMath math="d" /> が分かると、<InlineMath math="N" /> が分解できることも、知られています。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (素因数分解と RSA 問題の関係)">
                <p>(1) 素因数分解問題が解ければ、RSA 問題が解け、秘密指数 <InlineMath math="d" /> も求まる。</p>
                <p>(2) <InlineMath math="N" />、<InlineMath math="e" />、<InlineMath math="d" />（<InlineMath math="ed \equiv 1 \pmod{\varphi(N)}" />）が分かれば、確率的多項式時間で、<InlineMath math="N" /> の素因数分解が求まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="N = pq" /> が分解できれば、<InlineMath math="\varphi(N) = (p-1)(q-1)" /> が計算できる。Proposition 4.2-2 により、拡張ユークリッドの互除法で <InlineMath math="d" /> が求まり、<InlineMath math="x = c^d \bmod N" /> で、RSA 問題の解 <InlineMath math="x" /> が得られる。</p>
                <p className="mt-2">(2) 4-16 整数論II の Theorem 4.4-1 による。<InlineMath math="ed - 1" /> が <InlineMath math="\varphi(N)" /> の倍数であることを使って、無作為に選んだ <InlineMath math="a" /> から、1 回あたり確率 <InlineMath math="1/2" /> 以上で <InlineMath math="N" /> の非自明な因数が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題の (1) を、小さな数で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-2 (分解から秘密鍵を得る)">
                <p><InlineMath math="N = 3233" />、<InlineMath math="e = 17" /> を知った攻撃者が、<InlineMath math="N = 53 \times 61" /> と分解したとする。すると、<InlineMath math="\varphi(N) = 52 \cdot 60 = 3120" /> が分かる。Example 4.2-4 と同じ計算で、<InlineMath math="17 d \equiv 1 \pmod{3120}" /> から <InlineMath math="d = 2753" /> が得られる。以後、<InlineMath math="c = 2790" /> から、<InlineMath math="2790^{2753} \bmod 3233 = 65" /> が復号できる。</p>
            </ContentBox>

            <p className="leading-relaxed">なお、RSA 問題が解ければ、素因数分解が解けるのかどうかは、分かっていません。つまり、「RSA 問題が困難」という仮定は、「素因数分解が困難」という仮定より、一般には強い（あるいは同じ）仮定です。暗号の安全性の証明では、前者を、安全性の仮定として使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パディングなし RSA の脆弱性</h2>

            <p className="leading-relaxed">RSA 問題が困難であっても、前の節で構成した、パディングなしの RSA 暗号は、安全ではありません。「RSA 問題が困難」とは、ランダムな <InlineMath math="c" /> に対して、<InlineMath math="e" /> 乗根が求まらないことです。ところが、実際の平文は、ランダムではなく、小さな数のことが多いのです。</p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (小さな平文の暗号文)">
                <p><InlineMath math="m^e < N" /> ならば、<InlineMath math="c = m^e \bmod N" /> は、整数として <InlineMath math="c = m^e" /> と等しい。したがって、<InlineMath math="c" /> の通常の <InlineMath math="e" /> 乗根をとれば、平文 <InlineMath math="m" /> が求まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \le m^e < N" /> なので、<InlineMath math="m^e" /> を <InlineMath math="N" /> で割った余りは、<InlineMath math="m^e" /> 自身である。よって、<InlineMath math="c = m^e" /> が、整数の等式として成り立つ。<InlineMath math="x \mapsto x^e" /> は、非負整数の上で単調増加なので、整数の <InlineMath math="e" /> 乗根は、二分探索などで、効率よく求まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-3 (e = 3 で小さな平文)">
                <p>公開指数 <InlineMath math="e = 3" /> の RSA で、平文 <InlineMath math="m = 10" /> を暗号化する。<InlineMath math="10^3 = 1000" /> が <InlineMath math="N" /> より小さければ、暗号文は <InlineMath math="c = 1000" /> である。攻撃者は、<InlineMath math="1000" /> の 3 乗根 <InlineMath math="10" /> を、普通の計算で求めて、鍵なしで復号する。</p>
            </ContentBox>

            <p className="leading-relaxed">平文が小さくなくても、同じ平文が、複数の受信者に、同じ小さな指数で送られるときは、中国剰余定理を使って、平文を取り出せます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (ハーステッドの攻撃)">
                <p><InlineMath math="N_1, \ldots, N_e" /> を、どの 2 つも互いに素な法とする。同じ平文 <InlineMath math="m" />（<InlineMath math="\displaystyle m < \min_i N_i" />）が、公開指数 <InlineMath math="e" /> で、それぞれの法で暗号化され、暗号文 <InlineMath math="c_i = m^e \bmod N_i" /> が盗聴されたとき、攻撃者は、秘密鍵なしで <InlineMath math="m" /> を求められる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>中国剰余定理から、連立合同式 <InlineMath math="x \equiv c_i \pmod{N_i}" />（<InlineMath math="i = 1, \ldots, e" />）の解が、<InlineMath math="0 \le x < N_1 \cdots N_e" /> の範囲に、ただ 1 つ存在する。<InlineMath math="m^e" /> は、この連立合同式の解の 1 つである。</p>
                <p className="mt-2"><InlineMath math="m < N_i" /> がすべての <InlineMath math="i" /> で成り立つので、<InlineMath math="m^e < N_1 \cdots N_e" /> である。したがって、中国剰余定理の一意性から、解 <InlineMath math="x" /> は、整数としての <InlineMath math="m^e" /> に等しい。<InlineMath math="x" /> の整数の <InlineMath math="e" /> 乗根をとれば、<InlineMath math="m" /> が求まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-4 (e = 3 の 3 人の受信者)">
                <p><InlineMath math="e = 3" />、<InlineMath math="N_1 = 55" />、<InlineMath math="N_2 = 391" />、<InlineMath math="N_3 = 1189" /> とする。どの 2 つも互いに素である（<InlineMath math="55 = 5 \cdot 11" />、<InlineMath math="391 = 17 \cdot 23" />、<InlineMath math="1189 = 29 \cdot 41" />）。同じ平文 <InlineMath math="m = 10" /> を暗号化すると、</p>
                <BlockMath math="c_1 = 10, \qquad c_2 = 218, \qquad c_3 = 1000" />
                <p>が得られる（<InlineMath math="10^3 = 1000" /> を、それぞれの法で割った余り）。</p>
                <p className="mt-2">攻撃者は、中国剰余定理で、<InlineMath math="N_1 N_2 N_3 = 25569445" /> を法とする解 <InlineMath math="x" /> を求める。<InlineMath math="x = 1000" /> が、3 つの合同式 <InlineMath math="1000 \equiv 10 \pmod{55}" />、<InlineMath math="1000 \equiv 218 \pmod{391}" />、<InlineMath math="1000 \equiv 1000 \pmod{1189}" /> をすべて満たす。<InlineMath math="1000" /> の 3 乗根は <InlineMath math="10" /> で、平文 <InlineMath math="m = 10" /> が求まる。</p>
            </ContentBox>

            <p className="leading-relaxed">もう 1 つの弱点は、暗号化と積の関係です。パディングなしの RSA では、2 つの暗号文の積が、平文の積の暗号文になります。この性質は、暗号文を、中身を知らずに書き換えることを可能にします。</p>

            <ContentBox type="proposition" title="Proposition 4.3-3 (乗法的な準同型性)">
                <p>パディングなしの RSA 暗号について、任意の平文 <InlineMath math="m_1, m_2" /> に対して</p>
                <BlockMath math="\mathrm{Enc}(m_1) \cdot \mathrm{Enc}(m_2) \equiv \mathrm{Enc}(m_1 m_2) \pmod N" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>指数法則から、<InlineMath math="m_1^e \cdot m_2^e = (m_1 m_2)^e" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-5 (選択暗号文攻撃)">
                <p><InlineMath math="N = 3233" />、<InlineMath math="e = 17" /> で、<InlineMath math="\mathrm{Enc}(2) = 1752" />、<InlineMath math="\mathrm{Enc}(3) = 1211" /> である。積 <InlineMath math="1752 \cdot 1211 \bmod 3233 = 824" /> は、<InlineMath math="\mathrm{Enc}(6) = 824" /> と一致する。</p>
                <p className="mt-2">この性質を使うと、選択暗号文攻撃で、任意の暗号文を復号できる。攻撃者は、復号したい暗号文 <InlineMath math="c = 1211" /> に、<InlineMath math="\mathrm{Enc}(2) = 1752" /> を掛けた <InlineMath math="c' = 824" /> を、復号オラクルに渡す。<InlineMath math="c' \ne c" /> なので、問い合わせは許される。オラクルの答えは <InlineMath math="6" /> で、これを <InlineMath math="2" /> で割れば、<InlineMath math="3" /> が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="RSA 問題の困難性と、安全な暗号の間にあるもの">
                <p>この節の 3 つの攻撃（小さな平文、ハーステッドの攻撃、準同型性）は、いずれも RSA 問題を解くことなく、成功します。つまり、RSA 問題が困難であっても、素朴な RSA 暗号は、安全ではありません。原因は、暗号化が決定的で、平文に構造があることです。</p>
                <p className="mt-2">解決策は、平文に乱数を加える、パディングの導入です。次の節では、ランダムオラクルモデルのもとで、乱数を使う RSA の構成が、RSA 問題の困難性から、CPA 安全になることを証明します。そのうえで、実用の標準である OAEP を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、素因数分解問題と RSA 問題を整理し、パディングなし RSA の 3 つの脆弱性を見ました。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>素因数分解が解ければ RSA 問題が解け、秘密指数 <InlineMath math="d" /> を知ることは、<InlineMath math="N" /> を分解することと確率的多項式時間で同値である（Proposition 4.3-1）。</li>
                    <li><InlineMath math="m^e < N" /> のとき、<InlineMath math="e" /> 乗根で平文が求まる（Proposition 4.3-2）。</li>
                    <li>同じ平文が、互いに素な <InlineMath math="e" /> 個の法で暗号化されると、中国剰余定理で平文が求まる（Theorem 4.3-1）。</li>
                    <li>パディングなしの RSA は、乗法的な準同型で、選択暗号文攻撃に弱い（Proposition 4.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
