import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EllipticCurveCryptography() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">エルガマル暗号の仕組みは、群の中で離散対数問題が難しければ、どんな群でも動きます。前の節では、<InlineMath math="\mathbb{Z}_p^{\times}" /> の部分群を使いましたが、この群には、「指数計算法」という、離散対数を速く解く方法があります。そのため、安全性を保つには、<InlineMath math="p" /> を数千ビットの大きさにする必要があります。</p>

            <p className="leading-relaxed">楕円曲線上の群には、指数計算法に相当する速い解法が知られておらず、同じ安全性が、ずっと短い鍵で得られます。この節では、楕円曲線上の群で、鍵交換と暗号を構成し、安全性の水準を、鍵の長さと対応づけて調べます。楕円曲線上の点の加法による群の構造を、前提として使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">楕円曲線上の鍵交換と安全性の水準</h2>

            <ContentBox type="definition" title="Definition 4.6-1 (楕円曲線暗号のパラメータ)">
                <p><b>楕円曲線暗号</b>のパラメータは、次の組である。</p>
                <p>(1) 素数 <InlineMath math="p" /> と、有限体 <InlineMath math="\mathbb{F}_p" /> 上の楕円曲線 <InlineMath math="E : y^2 = x^3 + ax + b" />。</p>
                <p>(2) 位数が素数 <InlineMath math="n" /> の点 <InlineMath math="G \in E(\mathbb{F}_p)" />（<b>基点</b>）。</p>
                <p>暗号の演算は、基点 <InlineMath math="G" /> が生成する位数 <InlineMath math="n" /> の部分群で行う。この群で、点 <InlineMath math="kG" /> から <InlineMath math="k" /> を求める問題を、<b>楕円曲線離散対数問題</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-1 (F_17 上の小さな楕円曲線)">
                <p><InlineMath math="\mathbb{F}_{17}" /> 上の <InlineMath math="E : y^2 = x^3 + 2x + 2" /> で、<InlineMath math="G = (5, 1)" /> を考える。<InlineMath math="G" /> の倍数を順に計算すると、</p>
                <BlockMath math="\begin{aligned} 2G &= (6, 3), \quad 3G = (10, 6), \quad 4G = (3, 1), \\ 5G &= (9, 16), \quad 6G = (16, 13), \quad 7G = (0, 6), \\ 8G &= (13, 7), \quad 9G = (7, 6), \quad 10G = (7, 11), \\ 11G &= (13, 10), \quad 12G = (0, 11), \quad 13G = (16, 4), \\ 14G &= (9, 1), \quad 15G = (3, 16), \quad 16G = (10, 11), \\ 17G &= (6, 14), \quad 18G = (5, 16) \end{aligned}" />
                <p>となり、<InlineMath math="19G" /> は無限遠点 <InlineMath math="O" /> である。よって、<InlineMath math="G" /> の位数は 19（素数）で、基点として使える。</p>
            </ContentBox>

            <p className="leading-relaxed">この群で、ディフィー・ヘルマン型の鍵交換ができます。2 人が、それぞれ秘密の整数を選び、対応する点を交換して、共通の点を作ります。</p>

            <ContentBox type="proposition" title="Proposition 4.6-1 (楕円曲線ディフィー・ヘルマン鍵交換)">
                <p>アリスが秘密鍵 <InlineMath math="a" /> を選んで <InlineMath math="A = aG" /> を、ボブが秘密鍵 <InlineMath math="b" /> を選んで <InlineMath math="B = bG" /> を公開する。2 人は、それぞれ <InlineMath math="aB" /> と <InlineMath math="bA" /> を計算する。このとき、</p>
                <BlockMath math="aB = bA = abG" />
                <p>で、共通の点が得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点のスカラー倍は、結合法則を満たすので、<InlineMath math="a(bG) = (ab)G = (ba)G = b(aG)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">盗聴者は、<InlineMath math="A" /> と <InlineMath math="B" /> を見ますが、<InlineMath math="abG" /> を求めるには、楕円曲線上の CDH 問題を解く必要があります。小さな曲線で、実際に計算します。</p>

            <ContentBox type="example" title="Example 4.6-2 (共通の点の計算)">
                <p>Example 4.6-1 の曲線で、<InlineMath math="a = 3" />、<InlineMath math="b = 10" /> とする。<InlineMath math="A = 3G = (10, 6)" />、<InlineMath math="B = 10G = (7, 11)" /> が公開される。</p>
                <p className="mt-2">アリスは <InlineMath math="3B = 30G = 11G" />、ボブは <InlineMath math="10A = 30G = 11G" /> を計算し、どちらも（<InlineMath math="30 \equiv 11 \pmod{19}" /> より）<InlineMath math="11G = (13, 10)" /> に一致する。この点の座標から、共通の鍵を導く。</p>
            </ContentBox>

            <p className="leading-relaxed">では、楕円曲線の群は、どの程度の大きさにすれば、安全なのでしょうか。群の演算だけを使う汎用の方法では、位数 <InlineMath math="n" /> の群の離散対数を、<InlineMath math="O(\sqrt{n})" /> 回の演算で解けてしまいます。この上限が、位数の下限を決めます。</p>

            <ContentBox type="proposition" title="Proposition 4.6-2 (汎用的な攻撃と安全性の水準)">
                <p>位数 <InlineMath math="n" /> の群の離散対数問題は、群の演算だけを使うと、<InlineMath math="O(\sqrt{n})" /> 回の演算で解ける。したがって、<InlineMath math="s" /> ビットの安全性（<InlineMath math="2^s" /> 回の演算でも破れない）を得るには、位数 <InlineMath math="n" /> が、約 <InlineMath math="2s" /> ビット以上である必要がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>4-16 整数論II の Theorem 1.5-1 のベビーステップ・ジャイアントステップ法は、位数 <InlineMath math="n" /> の巡回群の離散対数を、<InlineMath math="O(\sqrt{n})" /> 回の群の演算で解く。このアルゴリズムは、群の構造を使わず、演算と等号の判定だけで動くので、楕円曲線にも適用できる。</p>
                <p className="mt-2"><InlineMath math="n \approx 2^{2s}" /> なら、<InlineMath math="\sqrt{n} \approx 2^s" /> で、<InlineMath math="s" /> ビットの安全性が得られる。<InlineMath math="n" /> がこれより小さければ、この攻撃で破れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.6-3 (鍵の長さの比較)">
                <p>位数が 256 ビット程度の楕円曲線は、約 128 ビットの安全性をもつ。同じ水準の安全性を RSA で得るには、現在知られている最良の素因数分解法（数体ふるい法）を考えると、約 3072 ビットの法が必要とされる。楕円曲線暗号は、鍵が約 12 分の 1 の長さで、同じ強さが得られる。</p>
                <p className="mt-2">この差は、素因数分解や、<InlineMath math="\mathbb{Z}_p^{\times}" /> の離散対数には、汎用の方法より速い方法があり、楕円曲線の離散対数には、まだ見つかっていないことによる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">楕円曲線による暗号化</h2>

            <p className="leading-relaxed">楕円曲線上でも、エルガマル型の暗号が作れます。ただし、平文を、曲線上の点として表すのは面倒なので、実際には、共有する点から共通鍵を導き、その鍵で本文を暗号化する方式が使われます。標準的なのは、ECIES と呼ばれる方式です。</p>

            <ContentBox type="definition" title="Definition 4.6-2 (ECIES)">
                <p>受信者の公開鍵を <InlineMath math="Q = dG" />（秘密鍵 <InlineMath math="d" />）とする。<b>ECIES</b>は、次のように暗号化する。</p>
                <p>(1) 一様な <InlineMath math="k" /> を選び、一時的な公開鍵 <InlineMath math="R = kG" /> を作る。</p>
                <p>(2) 共有する点 <InlineMath math="S = kQ" /> から、ハッシュ関数などで、暗号化用の鍵と認証用の鍵を導く。</p>
                <p>(3) 本文を、共通鍵暗号で暗号化し、MAC のタグを付ける。暗号文は、<InlineMath math="R" />、暗号化された本文、タグの組である。</p>
                <p>復号では、<InlineMath math="dR = kdG = S" /> から、同じ鍵を導いて、タグの検証と復号を行う。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-4 (共有する点の計算)">
                <p>Example 4.6-1 の曲線で、受信者の秘密鍵を <InlineMath math="d = 7" /> とする。公開鍵は <InlineMath math="Q = 7G = (0, 6)" /> である。送信者が <InlineMath math="k = 4" /> を選ぶと、<InlineMath math="R = 4G = (3, 1)" /> である。</p>
                <p className="mt-2">送信者は、<InlineMath math="S = kQ = 4 \cdot 7G = 28G = 9G = (7, 6)" /> を計算する（<InlineMath math="28 \equiv 9 \pmod{19}" />）。受信者は、<InlineMath math="dR = 7 \cdot 4G = 28G = (7, 6)" /> を計算し、同じ点を得る。この点から、鍵を導く。</p>
            </ContentBox>

            <p className="leading-relaxed">この暗号化の核心は、<InlineMath math="(R, H(S) \oplus m)" /> の形のエルガマル型の暗号です。これが CPA 安全であることを、ランダムオラクルモデルで示します。証明は、Theorem 4.4-1 と同様です。</p>

            <ContentBox type="theorem" title="Theorem 4.6-1 (ハッシュ関数つきエルガマル暗号の安全性)">
                <p>位数 <InlineMath math="q" /> の巡回群 <InlineMath math="G" /> で CDH 問題が困難であるとする。ランダムオラクルモデルで、<InlineMath math="H : G \to \{0,1\}^\ell" /> を用い、公開鍵 <InlineMath math="h = g^x" /> のもとでの暗号化を、一様な <InlineMath math="y" /> について</p>
                <BlockMath math="\mathrm{Enc}(m) = \bigl(g^y,\ H(h^y) \oplus m\bigr)" />
                <p>と定めると、この公開鍵暗号は、選択平文攻撃に対して安全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>攻撃者が、オラクルに <InlineMath math="h^y = g^{xy}" /> を問い合わせる事象を <InlineMath math="\mathsf{Query}" /> と書く。<InlineMath math="\mathsf{Query}" /> が起きない間、<InlineMath math="H(h^y)" /> は、攻撃者の知る情報と独立な一様乱数で、第 2 成分は <InlineMath math="b" /> について情報を持たない。したがって、<InlineMath math="\Pr[b' = b] \le 1/2 + \Pr[\mathsf{Query}]" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathsf{Query}" /> を起こす攻撃者 <InlineMath math="\mathcal{A}" /> から、CDH 問題を解く <InlineMath math="\mathcal{B}" /> を作る。<InlineMath math="\mathcal{B}" /> は、CDH 問題 <InlineMath math="(g^x, g^y)" /> を受け取り、公開鍵を <InlineMath math="g^x" />、チャレンジ暗号文の第 1 成分を <InlineMath math="g^y" />、第 2 成分を一様な値として <InlineMath math="\mathcal{A}" /> に渡す。<InlineMath math="\mathcal{A}" /> がオラクルに問い合わせた値のうち、<InlineMath math="g^{xy}" /> に当たるものがあれば、これが CDH 問題の解である。<InlineMath math="\mathcal{A}" /> の問い合わせの中から、1 つを一様に選んで出力すれば、<InlineMath math="\mathsf{Query}" /> が起きたとき、確率 <InlineMath math="1/q_H" /> で正解になる（<InlineMath math="q_H" /> は問い合わせの回数）。したがって、<InlineMath math="\Pr[\mathsf{Query}] \le q_H \cdot \Pr[\mathcal{B}\text{ が成功}]" /> で、CDH 問題が困難なので、無視できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="実用の曲線と、量子計算機への耐性">
                <p>実際によく使われる曲線は、NIST の P-256 と、Curve25519（鍵交換の方式は X25519）です。P-256 は、点の座標が特別な場合（無限遠点や、位数の小さい点）の検査が必要で、実装の注意点が多くあります。Curve25519 は、これらの落とし穴を避けるように設計されていて、実装が簡単です。</p>
                <p className="mt-2">なお、楕円曲線暗号は、RSA と同様、量子計算機のショアのアルゴリズムで、多項式時間で破られます。位数の小さな群の離散対数が、量子計算機では、効率よく解けるからです。この問題に備えるのが、第 7 章で扱う、格子に基づく耐量子暗号です。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、公開鍵暗号の安全性の定義、RSA 暗号、エルガマル暗号、楕円曲線暗号を学びました。次の章では、公開鍵の技術を使って、メッセージの出所を証明する、デジタル署名を扱います。</p>

            <ContentBox type="note" title="§4.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>楕円曲線暗号は、有限体上の曲線の、素数位数の基点が生成する群で、離散対数問題を使う（Definition 4.6-1）。</li>
                    <li>楕円曲線ディフィー・ヘルマン鍵交換は、<InlineMath math="a(bG) = b(aG)" /> で共通の点を得る（Proposition 4.6-1）。</li>
                    <li>汎用の攻撃は <InlineMath math="O(\sqrt{n})" /> なので、<InlineMath math="s" /> ビットの安全性には約 <InlineMath math="2s" /> ビットの位数が要る（Proposition 4.6-2）。</li>
                    <li>ECIES は、共有する点から鍵を導き、共通鍵暗号と MAC で本文を保護する（Definition 4.6-2、Theorem 4.6-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
