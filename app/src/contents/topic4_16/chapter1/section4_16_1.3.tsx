import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrimitiveRootClassification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">素数の冪の場合の構造が分かったので、一般の法について、乗法群がいつ巡回群になるかを判定できます。巡回群ならば、すべての可逆な剰余類が1つの元の冪で表せます。このような元が原始根です。原始根がある法は実は非常に限られていて、この節で完全な一覧を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">原始根をもつ法</h2>

            <p className="leading-relaxed">まず、素数とは限らない法に対して言葉を定めます。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (法mの原始根)">
                <p><InlineMath math="m \geq 2" /> とする。<InlineMath math="m" /> と互いに素な整数 <InlineMath math="g" /> で、法 <InlineMath math="m" /> での位数が <InlineMath math="\phi(m)" /> であるものを、法 <InlineMath math="m" /> の<b>原始根</b>（primitive root）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (法9の原始根)">
                <p><InlineMath math="2" /> の冪を法 <InlineMath math="9" /> で並べると <InlineMath math="2, 4, 8, 7, 5, 1" /> で、6個の可逆な剰余類がすべて現れる。よって <InlineMath math="2" /> は法 <InlineMath math="9" /> の原始根である。</p>
            </ContentBox>

            <p className="leading-relaxed">原始根がないことを示すには、乗法群が巡回群でないことを示します。巡回群では、位数 <InlineMath math="2" /> の元は高々1個です。</p>

            <ContentBox type="lemma" title="Lemma 1.3-1 (位数2の元と非巡回性)">
                <p><InlineMath math="m_1, m_2 \geq 3" /> が互いに素で <InlineMath math="m = m_1 m_2" /> ならば、法 <InlineMath math="m" /> の原始根は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 1.1-1 により、乗法群は2つの乗法群の直積に同型である。<InlineMath math="m_i \geq 3" /> だから、各成分で <InlineMath math="-1 \neq 1" /> であり、組 <InlineMath math="(-1, 1)" /> と <InlineMath math="(1, -1)" /> は相異なる位数 <InlineMath math="2" /> の元である。巡回群は位数 <InlineMath math="2" /> の元を高々1個しかもたないので、乗法群は巡回群でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題により、候補は急速に絞られます。残った候補では、実際に原始根が存在します。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (原始根が存在する法)">
                <p><InlineMath math="m \geq 2" /> とする。法 <InlineMath math="m" /> の原始根が存在するための必要十分条件は、<InlineMath math="m" /> が <InlineMath math="2" />、<InlineMath math="4" />、<InlineMath math="p^e" />、<InlineMath math="2p^e" />（<InlineMath math="p" /> は奇素数、<InlineMath math="e \geq 1" />）のいずれかであることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性を示す。<InlineMath math="m = 2, 4" /> は直接確かめられる。<InlineMath math="p^e" /> は Theorem 1.2-1 による。<InlineMath math="2p^e" /> では Corollary 1.1-1 から、乗法群は <InlineMath math="(\mathbb{Z}/p^e\mathbb{Z})^{\times}" /> に同型で巡回群である。</p>
                <p className="mt-2">必要性を示す。<InlineMath math="m" /> が一覧にないとする。<InlineMath math="m" /> が2の冪ならば <InlineMath math="m \geq 8" /> で、Theorem 1.2-2 から巡回群でない。そうでなければ奇素数 <InlineMath math="p" /> が <InlineMath math="m" /> を割る。<InlineMath math="m = p^a n" />（<InlineMath math="p \nmid n" />）と書くと、<InlineMath math="m" /> は一覧にないので <InlineMath math="n \geq 3" /> である。<InlineMath math="p^a \geq 3" /> でもあるから、Lemma 1.3-1 により原始根はない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の必要性の議論は、位数2の元の個数という、群の簡単な性質だけを使っていました。原始根がある法とない法を、隣り合う例で比べておきます。位数を順に計算すると、違いがはっきりします。</p>

            <ContentBox type="example" title="Example 1.3-2 (法18と法15)">
                <p><InlineMath math="18 = 2 \cdot 3^2" /> には原始根がある。実際 <InlineMath math="5" /> の冪は <InlineMath math="5, 7, 17, 13, 11, 1" /> で、<InlineMath math="\phi(18) = 6" /> 個すべてが現れる。一方 <InlineMath math="15" /> は一覧になく、どの可逆な元も位数は <InlineMath math="4" /> 以下である。</p>
            </ContentBox>

            <p className="leading-relaxed">原始根がない法でも、元の位数には上限があります。次にその上限を調べます。</p>

            <p className="leading-relaxed">分類の結果は、第1章の残りと第4章で、乗法群の元の位数を見積もるときの出発点になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分類の応用と位数の最大値</h2>

            <p className="leading-relaxed">乗法群のすべての元 <InlineMath math="a" /> に対して <InlineMath math="a^{n} = 1" /> となる最小の <InlineMath math="n" /> を、群の指数といいます。これは、オイラーの定理の指数 <InlineMath math="\phi(m)" /> を、どこまで小さくできるかという問題です。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (カーマイケル関数)">
                <p><InlineMath math="(\mathbb{Z}/m\mathbb{Z})^{\times}" /> のすべての元の位数の最小公倍数を <InlineMath math="\lambda(m)" /> と書き、<b>カーマイケル関数</b>（Carmichael function）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (法15の値)">
                <p><InlineMath math="(\mathbb{Z}/15\mathbb{Z})^{\times}" /> は位数 <InlineMath math="2" /> と <InlineMath math="4" /> の巡回群の直積だから <InlineMath math="\lambda(15) = 4" /> である。<InlineMath math="\phi(15) = 8" /> より小さい。</p>
            </ContentBox>

            <p className="leading-relaxed">カーマイケル関数は、構造定理を使ってすぐに計算できます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (カーマイケル関数の計算)">
                <p>(1) <InlineMath math="p" /> が奇素数のとき、または <InlineMath math="p^e = 2, 4" /> のとき、<InlineMath math="\lambda(p^e) = \phi(p^e)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="e \geq 3" /> のとき、<InlineMath math="\lambda(2^e) = 2^{e-2}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="m = p_1^{e_1} \cdots p_k^{e_k}" /> ならば、<InlineMath math="\lambda(m)" /> は <InlineMath math="\lambda(p_i^{e_i})" /> の最小公倍数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 乗法群が巡回群だから、指数は位数に等しい。</p>
                <p className="mt-2">(2) Theorem 1.2-2 の直積の指数は <InlineMath math="2" /> と <InlineMath math="2^{e-2}" /> の最小公倍数で <InlineMath math="2^{e-2}" /> である。</p>
                <p className="mt-2">(3) 直積群の指数は、成分の指数の最小公倍数である。Corollary 1.1-1 を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">したがって、<InlineMath math="m" /> と互いに素な <InlineMath math="a" /> はすべて <InlineMath math="a^{\lambda(m)} \equiv 1 \pmod m" /> を満たします。これはオイラーの定理を精密にしたものです。</p>

            <ContentBox type="example" title="Example 1.3-4 (法561の指数)">
                <p><InlineMath math="561 = 3 \cdot 11 \cdot 17" /> では、<InlineMath math="\lambda(561)" /> は <InlineMath math="2, 10, 16" /> の最小公倍数の <InlineMath math="80" /> である。<InlineMath math="80" /> は <InlineMath math="560" /> を割り切るので、<InlineMath math="561" /> と互いに素なすべての <InlineMath math="a" /> で <InlineMath math="a^{560} \equiv 1" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">素数でない <InlineMath math="561" /> がフェルマーの小定理の結論を満たすという、この現象は、第4章の素数判定で重要になります。</p>

            <ContentBox type="remark" title="アルティンの原始根予想">
                <p><InlineMath math="-1" /> でも平方数でもない整数 <InlineMath math="a" /> は、無限個の素数の原始根になると予想されています。これをアルティンの予想といいます。一般リーマン予想を仮定すれば正しいことが知られていますが、無条件の証明は得られていません。</p>
            </ContentBox>

            <p className="leading-relaxed">原始根の有無は、次の節以降の議論の前提を左右します。指数や離散対数を使う方法は原始根のある法で有効で、ない法では中国剰余定理で分けて扱います。カーマイケル関数は、そのどちらの場合にも使える指数の情報です。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>原始根をもつ法は <InlineMath math="2, 4, p^e, 2p^e" /> に限る（Theorem 1.3-1）。</li>
                    <li>互いに素な3以上の因数があると、位数2の元が複数できる。</li>
                    <li>乗法群の指数はカーマイケル関数 <InlineMath math="\lambda(m)" /> で、素数冪の値の最小公倍数である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
