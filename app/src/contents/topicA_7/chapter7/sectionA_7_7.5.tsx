import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PostQuantumStandardization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この章の最初に、RSA や楕円曲線の暗号は、量子計算機に対して安全でないと述べました。ここまで、その代替の第 1 候補として、格子にもとづく LWE 暗号を学びました。しかし、暗号の安全性は、1 つの数学的な問題の難しさに、頼っています。もしも、その問題が、将来、効率よく解かれたら、その暗号は破れます。そこで、異なる数学的な基盤をもつ、複数の方式を用意しておくことが、重要です。</p>

            <p className="leading-relaxed">この節では、量子計算機が暗号に与える影響を整理し、格子以外の耐量子暗号として、ハッシュ関数だけにもとづく署名（マークル署名）と、誤り訂正符号にもとづく暗号（マッケリース暗号）を見ます。最後に、標準化の動向を概観します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">量子計算機の影響と耐量子暗号</h2>

            <ContentBox type="definition" title="Definition 7.5-1 (耐量子暗号)">
                <p><b>耐量子暗号（post-quantum cryptography）</b>は、量子計算機を使っても、効率よく破れないと考えられていて、かつ、通常の（古典的な）計算機で実行できる暗号方式である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-1 (量子アルゴリズムの影響)">
                <p>ショアのアルゴリズムは、素因数分解と離散対数問題を、量子計算機で、多項式時間で解く。したがって、RSA、ディフィー＝ヘルマン鍵交換、エルガマル暗号、楕円曲線暗号と、DSA や ECDSA の署名は、すべて破られる。</p>
                <p className="mt-2">グローバーのアルゴリズムは、<InlineMath math="N" /> 通りの鍵の探索を、<InlineMath math="\sqrt{N}" /> 回ほどの量子計算で行う。したがって、<InlineMath math="n" /> ビットの鍵の共通鍵暗号の安全性は、およそ <InlineMath math="n/2" /> ビットに下がる。AES-128 は約 64 ビット、AES-256 は約 128 ビットの強さになる。鍵を倍の長さにすれば、対策になる。ハッシュ関数の原像計算も、同様に、半分のビット数になる。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="「今集めて、後で解読する」攻撃">
                <p>大規模な量子計算機が、実現するのは、まだ先かもしれません。しかし、攻撃者が、今の暗号化された通信を、保存しておき、将来、量子計算機が実現してから、解読することは、可能です。この攻撃を、「今集めて、後で解読する（harvest now, decrypt later）」といいます。数十年先まで秘匿すべき情報は、今のうちから、耐量子暗号に移行する必要があります。そのため、標準化と移行の準備が、急がれています。</p>
            </ContentBox>

            <p className="leading-relaxed">格子以外の耐量子暗号として、最も保守的なのが、ハッシュ関数だけにもとづく署名です。安全性の根拠が、ハッシュ関数の衝突困難性だけなので、新しい数学的な仮定を、必要としません。基本となる道具は、マークル木です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハッシュに基づく署名</h2>

            <ContentBox type="definition" title="Definition 7.5-2 (マークル木)">
                <p><InlineMath math="2^h" /> 個の値 <InlineMath math="x_1, \ldots, x_{2^h}" /> に対する<b>マークル木（Merkle tree）</b>は、葉を <InlineMath math="x_i" /> の（ハッシュ値の）列とし、隣り合う 2 つの値 <InlineMath math="l, r" /> から、親の値 <InlineMath math="H(l \| r)" /> を作る操作を、根まで繰り返してできる 2 分木である。根の値を<b>根ハッシュ</b>という。</p>
                <p>葉 <InlineMath math="x_i" /> の<b>認証パス</b>は、<InlineMath math="x_i" /> から根までの経路上の各ノードの、兄弟のノードの値の列（<InlineMath math="h" /> 個）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-2 (4 枚の葉のマークル木)">
                <p>説明のために、安全でない小さなハッシュ関数 <InlineMath math="H(l, r) = (5l + r) \bmod 17" /> を使う。4 枚の葉を <InlineMath math="3, 9, 4, 6" /> とする。<InlineMath math="H(3, 9) = 24 \bmod 17 = 7" />、<InlineMath math="H(4, 6) = 26 \bmod 17 = 9" /> で、根は <InlineMath math="H(7, 9) = 44 \bmod 17 = 10" /> である。</p>
                <p className="mt-2">葉 2（値 9）の認証パスは、葉 1 の値 <InlineMath math="3" />（左の兄弟）と、右の部分木の値 <InlineMath math="9" /> の、2 個である。検証者は、<InlineMath math="H(3, 9) = 7" />、<InlineMath math="H(7, 9) = 10" /> と根まで計算して、根ハッシュ <InlineMath math="10" /> と比べる。一致するので、値 9 が、この木の葉 2 であると確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">認証パスは、わずか <InlineMath math="h" /> 個の値で、葉の所属を保証します。そして、ハッシュ関数が衝突困難なら、偽の葉を認証パスで通すことは、できません。</p>

            <ContentBox type="proposition" title="Proposition 7.5-1 (認証パスの検証)">
                <p>高さ <InlineMath math="h" /> のマークル木で、認証パスの検証は、<InlineMath math="h" /> 回のハッシュ計算で行え、<InlineMath math="h" /> 個のハッシュ値から、葉の所属が確かめられる。ハッシュ関数が衝突困難ならば、木の中の葉と異なる値を、その位置の葉として、認証パスで通すことは、できない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半は、定義から、明らかである。後半を、対偶で示す。位置 <InlineMath math="i" /> の本当の葉が <InlineMath math="x" /> で、攻撃者が、<InlineMath math="x' \ne x" /> と偽の認証パスを作り、根まで検証を通したとする。</p>
                <p className="mt-2">本当の経路と、偽の経路で、各段のノードの値を比べる。最下段では、本当の入力と偽の入力が、異なる（葉が <InlineMath math="x \ne x'" /> である）。根では、2 つの値が一致する。したがって、最下段の出力が異なり、ある段で、初めて出力が一致する。その段の入力は、1 つ下の段で、出力が異なっていたので、本当の入力と偽の入力が、異なる。出力が一致するので、これは <InlineMath math="H" /> の衝突である。したがって、偽の葉を通すことは、衝突を見つけることと同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これを、第 5 章のランポート署名と組み合わせると、何度も署名できる方式が得られます。ランポート署名は、1 組の鍵で 1 回しか使えませんが、マークル木に、多数の一回署名の検証鍵を載せれば、鍵を使い捨てにしながら、1 つの根ハッシュを、公開鍵として使い続けられます。</p>

            <ContentBox type="theorem" title="Theorem 7.5-1 (マークル署名)">
                <p>一回署名と、衝突困難なハッシュ関数から、<InlineMath math="2^h" /> 回まで署名できる、偽造不可能な署名方式が作れる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>構成：<InlineMath math="2^h" /> 組の、一回署名の鍵 <InlineMath math="(\mathit{pk}_i, \mathit{sk}_i)" /> を作る。検証鍵 <InlineMath math="\mathit{pk}_i" /> のハッシュ値を葉とする、マークル木を作り、公開鍵を根ハッシュ <InlineMath math="\mathrm{root}" /> とする。<InlineMath math="i" /> 番目の署名は、<InlineMath math="\mathit{sk}_i" /> による一回署名 <InlineMath math="\sigma_i" />、<InlineMath math="\mathit{pk}_i" />、葉 <InlineMath math="i" /> の認証パスの組とする。署名のたびに、<InlineMath math="i" /> を 1 つずつ進める。検証者は、一回署名 <InlineMath math="\sigma_i" /> を <InlineMath math="\mathit{pk}_i" /> で検証し、<InlineMath math="\mathit{pk}_i" /> が根ハッシュまでつながることを、認証パスで確かめる。</p>
                <p className="mt-2">安全性：偽造者が、新しい文書の有効な署名 <InlineMath math="(\sigma, \mathit{pk}, \text{パス})" /> を出したとする。<InlineMath math="\mathit{pk}" /> が、木の中の葉 <InlineMath math="i" /> の <InlineMath math="\mathit{pk}_i" /> と等しければ、<InlineMath math="i" /> 番目の鍵で、<InlineMath math="i" /> 番目に署名していない新しい文書の署名なので、一回署名の偽造である。<InlineMath math="\mathit{pk}" /> が、木の中のどの葉とも異なれば、Proposition 7.5-1 から、ハッシュ関数の衝突を見つけたことになる。一回署名が偽造不可能で、ハッシュ関数が衝突困難なら、どちらも、無視できる確率でしか起きない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">符号に基づく暗号と標準化</h2>

            <p className="leading-relaxed">もう 1 つの有力な基盤が、誤り訂正符号です。誤りを含む符号語から、元の符号語を復元する問題は、一般の符号では、難しいことが知られています。一方、特別な構造をもつ符号なら、効率のよい復号法があります。マッケリース暗号は、この差を使います。構造のある符号を、構造のないランダムな符号に見せかけて公開し、秘密の構造を知る人だけが、復号できるようにします。</p>

            <ContentBox type="definition" title="Definition 7.5-3 (マッケリース暗号)">
                <p>線形符号の生成行列 <InlineMath math="G" />（<InlineMath math="k \times n" />）で、<InlineMath math="t" /> 個までの誤りを効率よく訂正できる復号法をもつものを選ぶ。可逆な <InlineMath math="k \times k" /> 行列 <InlineMath math="S" /> と、置換行列 <InlineMath math="P" />（<InlineMath math="n \times n" />）を一様に選ぶ。<b>マッケリース暗号</b>は、次のとおり構成される。</p>
                <p>(1) 鍵生成：公開鍵を <InlineMath math="G' = SGP" />、秘密鍵を <InlineMath math="(S, G, P)" /> とする。</p>
                <p>(2) 暗号化：平文 <InlineMath math="m \in \mathbb{F}_2^k" /> に対して、重みが <InlineMath math="t" /> 以下の誤り <InlineMath math="e" /> を選び、<InlineMath math="c = mG' + e" /> を出力する。</p>
                <p>(3) 復号：<InlineMath math="cP^{-1}" /> を符号 <InlineMath math="G" /> の復号法で訂正して <InlineMath math="mS" /> を得て、<InlineMath math="m = (mS) S^{-1}" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-3 (ハミング符号 [7, 4] での小さな例)">
                <p>ハミング符号 <InlineMath math="[7, 4]" />（1 個の誤りを訂正できる）の生成行列を、<InlineMath math="G = (I_4 \mid Q)" />、<InlineMath math="Q" /> の行を <InlineMath math="110, 101, 011, 111" /> とする。<InlineMath math="S" /> を、対角と上の隣が 1 の 4 次の上三角行列（その逆行列は、上三角がすべて 1）、<InlineMath math="P" /> を、座標を <InlineMath math="(3, 5, 7, 1, 2, 4, 6)" /> の順に並べ替える置換とする。公開鍵は、</p>
                <BlockMath math="G' = SGP = \begin{pmatrix} 0&0&1&1&1&0&1 \\ 1&1&0&0&1&0&1 \\ 1&1&0&0&0&1&0 \\ 0&1&1&0&0&1&1 \end{pmatrix}" />
                <p>である。</p>
                <p className="mt-2">暗号化：<InlineMath math="m = 1011" /> で、<InlineMath math="mG' = 1001100" />。誤り <InlineMath math="e = 0000100" />（第 5 座標）を加えて、<InlineMath math="c = 1001000" /> を送る。</p>
                <p className="mt-2">復号：座標の並べ替えを元に戻して <InlineMath math="cP^{-1} = 1010000" />。ハミング符号のシンドロームは <InlineMath math="101" /> で、これは検査行列の第 2 列に当たる。第 2 座標を反転して、符号語 <InlineMath math="1110000" /> を得る。先頭 4 ビットが <InlineMath math="mS = 1110" /> で、<InlineMath math="S^{-1}" /> を掛けて <InlineMath math="m = 1011" /> が戻る。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、置換 <InlineMath math="P" /> は、誤りの位置を移すだけで、誤りの個数は変えません。この観察が、正確性の証明の鍵です。</p>

            <ContentBox type="proposition" title="Proposition 7.5-2 (マッケリース暗号の正確性)">
                <p>誤りの重みが <InlineMath math="t" /> 以下ならば、マッケリース暗号は、正しく復号される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c = mSGP + e" /> の両辺に、右から <InlineMath math="P^{-1}" /> を掛けると、<InlineMath math="cP^{-1} = (mS) G + eP^{-1}" /> を得る。<InlineMath math="eP^{-1}" /> は、<InlineMath math="e" /> の座標を並べ替えたもので、重みは、<InlineMath math="e" /> の重みと等しく、<InlineMath math="t" /> 以下である。したがって、<InlineMath math="cP^{-1}" /> は、符号語 <InlineMath math="(mS)G" /> に、重み <InlineMath math="t" /> 以下の誤りが加わったものである。符号 <InlineMath math="G" /> は、<InlineMath math="t" /> 個までの誤りを訂正できるので、<InlineMath math="(mS) G" />、したがって <InlineMath math="mS" /> が復元される。<InlineMath math="S" /> は可逆なので、<InlineMath math="m = (mS) S^{-1}" /> が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="NIST の標準化と、解読された方式">
                <p>アメリカの NIST は、2016 年から、耐量子暗号の公募を行いました。2024 年に、最初の標準が、確定しました。鍵カプセル化は ML-KEM（FIPS 203、Kyber にもとづく格子暗号）、署名は ML-DSA（FIPS 204、格子暗号）と SLH-DSA（FIPS 205、ハッシュにもとづく署名で、この節のマークル署名の発展形）です。符号にもとづく方式（Classic McEliece など）も、追加の候補として、評価が続いています。</p>
                <p className="mt-2">標準化の過程で、有力だった方式が、解読されることもありました。同種写像にもとづく SIKE は、2022 年に、通常の計算機で、短時間のうちに、鍵が復元されました。多変数多項式にもとづく署名の Rainbow も、同じ年に、実用的な時間で破られました。新しい数学的な基盤の安全性は、長い期間の検証を、経る必要があります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、量子計算機の影響、マークル署名、マッケリース暗号、標準化の動向を見ました。これで、暗号理論の章は、終わりです。</p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ショアのアルゴリズムは、RSA、離散対数、楕円曲線の暗号を破る。グローバーのアルゴリズムは、共通鍵の強さを半分にする（Example 7.5-1）。</li>
                    <li>マークル木は、認証パス <InlineMath math="h" /> 個で、葉の所属を示し、ハッシュ関数が衝突困難なら、偽の葉は通らない（Proposition 7.5-1）。</li>
                    <li>マークル署名は、一回署名と衝突困難なハッシュ関数から、<InlineMath math="2^h" /> 回署名できる、偽造不可能な方式である（Theorem 7.5-1）。</li>
                    <li>マッケリース暗号は、構造のある符号を、ランダムな符号に見せて公開し、誤りを加えて暗号化する（Definition 7.5-3、Proposition 7.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
