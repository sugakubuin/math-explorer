import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ElGamalAndDdh() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">RSA 暗号は、素因数分解の難しさに基づいていました。もう 1 つの代表的な公開鍵暗号は、離散対数問題の難しさに基づくエルガマル暗号（ElGamal encryption）です。離散対数問題とは、有限群の中で、<InlineMath math="g^x" /> から <InlineMath math="x" /> を求める問題でした。</p>

            <p className="leading-relaxed">この節では、離散対数問題の仲間である、CDH 問題と DDH 問題を定義して、それらの強さを比べます。そのうえで、エルガマル暗号が、DDH 問題の困難性から、CPA 安全であることを証明します。同時に、エルガマル暗号が、暗号文の書き換えを許す性質（展性）を持つことも見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散対数問題と DDH 問題</h2>

            <ContentBox type="definition" title="Definition 4.5-1 (離散対数問題、CDH 問題、DDH 問題)">
                <p><InlineMath math="G" /> を、生成元 <InlineMath math="g" /> をもつ位数 <InlineMath math="q" /> の巡回群とする。</p>
                <p>(1) <b>離散対数問題（DL）</b>：一様な <InlineMath math="x \in \mathbb{Z}_q" /> について、<InlineMath math="g^x" /> から <InlineMath math="x" /> を求める。</p>
                <p>(2) <b>計算ディフィー・ヘルマン問題（CDH）</b>：一様な <InlineMath math="x, y \in \mathbb{Z}_q" /> について、<InlineMath math="(g^x, g^y)" /> から <InlineMath math="g^{xy}" /> を求める。</p>
                <p>(3) <b>決定ディフィー・ヘルマン問題（DDH）</b>：一様な <InlineMath math="x, y, z \in \mathbb{Z}_q" /> について、<InlineMath math="(g^x, g^y, g^{xy})" /> と <InlineMath math="(g^x, g^y, g^z)" /> を、見分ける。</p>
                <p>PPT のアルゴリズムが、無視できない確率や優位性で解けないとき、その問題は<b>困難</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (小さな群での離散対数)">
                <p>素数 <InlineMath math="p = 23" /> の乗法群 <InlineMath math="\mathbb{Z}_{23}^{\times}" /> には、位数 11 の部分群 <InlineMath math="G = \langle 4 \rangle" /> がある。<InlineMath math="4^x \bmod 23" /> を <InlineMath math="x = 0, 1, \ldots, 10" /> について計算すると、</p>
                <BlockMath math="1,\ 4,\ 16,\ 18,\ 3,\ 12,\ 2,\ 8,\ 9,\ 13,\ 6" />
                <p>となる（<InlineMath math="4^{11} = 1" /> で、一巡する）。この表を逆に引くと、<InlineMath math="h = 2" /> の離散対数は <InlineMath math="x = 6" /> である。小さな群では、表を作れば解けるが、位数が大きければ、できない。</p>
            </ContentBox>

            <p className="leading-relaxed">3 つの問題には、強さの順序があります。DDH 問題が、いちばん易しく（解きやすく）、離散対数問題が、いちばん難しい（解きにくい）、という関係です。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (3 つの問題の強さ)">
                <p>群 <InlineMath math="G" /> において、次の含意が成り立つ。</p>
                <p>(1) 離散対数問題が解ければ、CDH 問題が解ける。</p>
                <p>(2) CDH 問題が解ければ、DDH 問題が解ける。</p>
                <p>したがって、DDH 問題が困難であるという仮定は、CDH 問題が困難であるという仮定より強く、さらに、離散対数問題が困難であるという仮定より強い。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(g^x, g^y)" /> が与えられたとき、離散対数問題を解いて <InlineMath math="x" /> を求め、<InlineMath math="(g^y)^x = g^{xy}" /> を計算すればよい。</p>
                <p className="mt-2">(2) <InlineMath math="(g^x, g^y, C)" /> が与えられたとき、CDH 問題を解いて <InlineMath math="g^{xy}" /> を求め、<InlineMath math="C = g^{xy}" /> かどうかを比べればよい。等しければ、第 3 成分が <InlineMath math="g^{xy}" /> の組と判定し、そうでなければ <InlineMath math="g^z" /> の組と判定する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">DDH 問題は、群の選び方によっては、簡単に解けてしまいます。その典型が、<InlineMath math="\mathbb{Z}_p^{\times}" /> 全体を使う場合です。群の元が、平方剰余かどうかが、指数の偶奇に対応するので、そこから情報が漏れます。</p>

            <ContentBox type="proposition" title="Proposition 4.5-2 (Z_p^* 全体での DDH 問題)">
                <p><InlineMath math="p" /> を奇素数、<InlineMath math="g" /> を <InlineMath math="\mathbb{Z}_p^{\times}" /> の生成元とする。この群では、DDH 問題を、効率よく解ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g" /> は生成元なので、平方非剰余である（位数が <InlineMath math="p - 1" /> で、平方剰余の群の位数 <InlineMath math="(p-1)/2" /> より大きい）。オイラーの基準から、<InlineMath math="g^a" /> が平方剰余であることと、<InlineMath math="a" /> が偶数であることは同値である。すなわち、ルジャンドル記号は <InlineMath math="\left(\frac{g^a}{p}\right) = (-1)^a" /> となる。</p>
                <p className="mt-2"><InlineMath math="xy" /> が偶数であることは、<InlineMath math="x" /> と <InlineMath math="y" /> の少なくとも一方が偶数であることと同値である。したがって、<InlineMath math="g^{xy}" /> が平方剰余になるのは、<InlineMath math="g^x" /> か <InlineMath math="g^y" /> が平方剰余のときに限る。見分ける方法は、組 <InlineMath math="(g^x, g^y, C)" /> に対して、<InlineMath math="C" /> が平方剰余かどうかが、この規則と一致するかを調べることである。<InlineMath math="C = g^{xy}" /> なら必ず一致し、<InlineMath math="C = g^z" />（<InlineMath math="z" /> が一様）なら、確率 <InlineMath math="1/2" /> で一致しない。ルジャンドル記号は、オイラーの基準と繰り返し二乗法で、効率よく計算できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.5-2 (平方剰余による判別)">
                <p><InlineMath math="p = 23" />、<InlineMath math="g = 5" />（<InlineMath math="\mathbb{Z}_{23}^{\times}" /> の生成元）とする。<InlineMath math="x = 6" />、<InlineMath math="y = 15" /> に対して、<InlineMath math="g^x = 8" />、<InlineMath math="g^y = 19" />、<InlineMath math="g^{xy} = 5^{90 \bmod 22} = 5^2 = 2" /> である。</p>
                <p className="mt-2">8 は <InlineMath math="5^6" />（偶数乗）なので平方剰余で、規則から、<InlineMath math="g^{xy}" /> も平方剰余でなければならない。実際 <InlineMath math="2 = 5^2" /> は平方剰余で、一致する。</p>
                <p className="mt-2">一方、乱数の組 <InlineMath math="(8, 19, 17)" />（<InlineMath math="17 = 5^7" />、奇数乗）では、17 は平方非剰余で、規則に反する。この組は、ディフィー・ヘルマンの組ではないと判定できる。</p>
            </ContentBox>

            <p className="leading-relaxed">この性質があるため、暗号に使う群は、<InlineMath math="\mathbb{Z}_p^{\times}" /> 全体ではなく、素数位数の部分群（Example 4.5-1 の <InlineMath math="\langle 4 \rangle" /> のような群）を選びます。素数位数の群には、平方剰余のような、位数の約数に由来する構造がありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エルガマル暗号</h2>

            <ContentBox type="definition" title="Definition 4.5-2 (エルガマル暗号)">
                <p><InlineMath math="G" /> を、生成元 <InlineMath math="g" /> をもつ位数 <InlineMath math="q" /> の巡回群とする。<b>エルガマル暗号</b>は、次のように構成される。</p>
                <p>(1) 鍵生成：一様な <InlineMath math="x \in \mathbb{Z}_q" /> を選び、公開鍵を <InlineMath math="h = g^x" />、秘密鍵を <InlineMath math="x" /> とする。</p>
                <p>(2) 暗号化：平文 <InlineMath math="m \in G" /> に対して、一様な <InlineMath math="y \in \mathbb{Z}_q" /> を選び、</p>
                <BlockMath math="c = (c_1, c_2) = (g^y,\ h^y m)" />
                <p>(3) 復号：<InlineMath math="m = c_2 \cdot c_1^{-x}" /> を計算する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-3 (小さな群でのエルガマル暗号)">
                <p><InlineMath math="G = \langle 4 \rangle \subset \mathbb{Z}_{23}^{\times}" />（位数 11）、<InlineMath math="g = 4" /> とする。秘密鍵 <InlineMath math="x = 6" /> のとき、公開鍵は <InlineMath math="h = 4^6 = 2" /> である。平文 <InlineMath math="m = 9" />（<InlineMath math="G" /> の元）を、<InlineMath math="y = 3" /> で暗号化する。</p>
                <p className="mt-2"><InlineMath math="c_1 = 4^3 = 64 \bmod 23 = 18" />、<InlineMath math="h^y = 2^3 = 8" />、<InlineMath math="c_2 = 8 \cdot 9 = 72 \bmod 23 = 3" />。暗号文は <InlineMath math="(18, 3)" /> である。</p>
                <p className="mt-2">復号では、<InlineMath math="c_1^x = 18^6 \bmod 23 = 8" /> を求め、その逆元は <InlineMath math="8 \cdot 3 = 24 \equiv 1" /> より <InlineMath math="3" /> である。よって、<InlineMath math="m = c_2 \cdot 3 = 3 \cdot 3 = 9" /> が戻る。</p>
            </ContentBox>

            <p className="leading-relaxed">エルガマル暗号の暗号化は、毎回乱数 <InlineMath math="y" /> を使う、確率的な暗号化です。同じ平文でも、<InlineMath math="y" /> によって、暗号文が毎回変わります。この性質は、Proposition 4.1-1 の要求に合います。実際、DDH 問題が困難なら、CPA 安全であることが、証明できます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (エルガマル暗号の安全性)">
                <p>エルガマル暗号は、正確である。さらに、群 <InlineMath math="G" /> で DDH 問題が困難ならば、エルガマル暗号は、選択平文攻撃に対して安全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正確性：<InlineMath math="c_2 \cdot c_1^{-x} = h^y m \cdot g^{-xy} = g^{xy} m g^{-xy} = m" /> である。</p>
                <p className="mt-2">安全性：CPA 攻撃者 <InlineMath math="\mathcal{A}" /> から、DDH の識別器 <InlineMath math="D" /> を作る。<InlineMath math="D" /> は、組 <InlineMath math="(g^x, g^y, g^z)" /> を受け取る（<InlineMath math="z = xy" /> か、一様な <InlineMath math="z" /> のどちらか）。<InlineMath math="g^x" /> を公開鍵として <InlineMath math="\mathcal{A}" /> に渡し、<InlineMath math="\mathcal{A}" /> が出す <InlineMath math="m_0, m_1" /> に対して、一様な <InlineMath math="b" /> を選び、チャレンジの暗号文を <InlineMath math="(g^y,\ g^z m_b)" /> とする。<InlineMath math="\mathcal{A}" /> の出力 <InlineMath math="b'" /> が <InlineMath math="b' = b" /> なら 1 を出力する。</p>
                <p className="mt-2"><InlineMath math="z = xy" /> のとき、これは正しいエルガマル暗号文で、<InlineMath math="D" /> が 1 を出力する確率は、<InlineMath math="\mathcal{A}" /> の成功確率に等しい。<InlineMath math="z" /> が一様なとき、<InlineMath math="g^z" /> は <InlineMath math="G" /> の一様な元なので、<InlineMath math="g^z m_b" /> も <InlineMath math="G" /> の一様な元で、<InlineMath math="b" /> と独立である。このとき、成功確率はちょうど <InlineMath math="1/2" /> である。したがって、<InlineMath math="\mathcal{A}" /> の優位性は、<InlineMath math="D" /> の DDH の優位性に等しく、DDH が困難なら無視できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一方、エルガマル暗号は、CCA 安全ではありません。暗号文の第 2 成分に、群の元を掛けると、平文にその元を掛けたものの暗号文になるからです。</p>

            <ContentBox type="proposition" title="Proposition 4.5-3 (エルガマル暗号の展性)">
                <p><InlineMath math="(c_1, c_2)" /> が <InlineMath math="m" /> の暗号文ならば、任意の <InlineMath math="m' \in G" /> に対して、<InlineMath math="(c_1,\ c_2 m')" /> は <InlineMath math="m m'" /> の暗号文である。したがって、エルガマル暗号は、選択暗号文攻撃に対して安全でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c_2 m' = h^y m m'" /> なので、<InlineMath math="(g^y,\ h^y (m m'))" /> は、同じ乱数 <InlineMath math="y" /> による <InlineMath math="m m'" /> の暗号文である。</p>
                <p className="mt-2">CCA 攻撃は、次のとおり。チャレンジの暗号文 <InlineMath math="(c_1, c_2)" /> と、<InlineMath math="m_0 \ne m_1" /> に対して、<InlineMath math="m' \ne 1" /> を選び、<InlineMath math="(c_1, c_2 m')" /> を復号オラクルに渡す。この暗号文は、チャレンジとは異なるので、問い合わせが許される。答え <InlineMath math="m_b m'" /> に <InlineMath math="m'^{-1}" /> を掛けると、<InlineMath math="m_b" /> が分かり、<InlineMath math="b" /> が確定する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.5-4 (暗号文の書き換え)">
                <p>Example 4.5-3 の暗号文 <InlineMath math="(18, 3)" />（平文 9）を、<InlineMath math="m' = 2" /> で書き換える。<InlineMath math="(c_1,\ c_2 m') = (18,\ 6)" /> である。復号すると、<InlineMath math="6 \cdot 3 = 18" />（<InlineMath math="3 = c_1^{-x}" />）で、平文は <InlineMath math="9 \times 2 = 18" /> になる。攻撃者は、平文 9 を知らなくても、その 2 倍の暗号文を作れた。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="展性を利点として使う場合">
                <p>展性は、CCA 安全性には不利ですが、使い方によっては、利点になります。エルガマル暗号の準同型性を使うと、暗号文のまま、平文の積を計算できます。電子投票や、秘密分散の応用で、この性質が活かされます。この方向の発展として、暗号文のまま加算と乗算の両方ができる完全準同型暗号が知られています。この教材では、これ以上は扱いません。</p>
                <p className="mt-2">なお、エルガマル暗号の暗号文は、平文の 2 倍の長さです。実際には、エルガマル暗号の考え方を、鍵カプセル化（共通鍵を送る）に応用した、ハイブリッド方式が使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、DL、CDH、DDH の強さの順序と、エルガマル暗号の CPA 安全性、そして展性による CCA 安全性の欠如を見ました。次の節では、離散対数問題を、楕円曲線上の群で考え、短い鍵で高い安全性を実現する楕円曲線暗号を扱います。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>離散対数問題、CDH 問題、DDH 問題の順に、仮定が強くなる（Definition 4.5-1、Proposition 4.5-1）。</li>
                    <li><InlineMath math="\mathbb{Z}_p^{\times}" /> 全体では、平方剰余の判定で DDH 問題が解けるので、素数位数の部分群を使う（Proposition 4.5-2）。</li>
                    <li>エルガマル暗号は、<InlineMath math="(g^y, h^y m)" /> で、DDH 問題が困難なら、CPA 安全である（Definition 4.5-2、Theorem 4.5-1）。</li>
                    <li>暗号文を書き換えられる展性があり、CCA 安全ではない（Proposition 4.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
